import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", "site-v181 (1)", ".wrangler", "HANDOFF"]);
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(path.relative(root, full).split(path.sep).join("/"));
  }
}
walk(root);
const fileSet = new Set(files);
const errors = [];
const warnings = [];
const exists = (from, raw) => {
  let value;
  try { value = decodeURIComponent(raw.split(/[?#]/, 1)[0]); }
  catch { value = raw.split(/[?#]/, 1)[0]; }
  if (!value || value.startsWith("/")) value = value.replace(/^\/+/, "");
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(from), value));
  return target === "." || fileSet.has(target);
};

const htmlFiles = files.filter(f => f.endsWith(".html"));
let localRefs = 0;
for (const file of htmlFiles) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  if (!/<title>\s*[^<]+<\/title>/i.test(source)) warnings.push(`${file}: missing title`);
  if (!/<meta\b[^>]*name=["']viewport["']/i.test(source)) warnings.push(`${file}: missing viewport meta`);
  for (const match of source.matchAll(/\b(?:href|src|poster)=["']([^"'<>]+)["']/gi)) {
    const ref = match[1].trim();
    if (!ref || /^(?:https?:|mailto:|tel:|data:|blob:|javascript:|#|\/\/)/i.test(ref)) continue;
    localRefs++;
    if (!exists(file, ref)) errors.push(`${file}: missing local reference ${ref}`);
  }
}

const jsFiles = files.filter(f => f.endsWith(".js"));
for (const file of jsFiles) {
  try { new vm.Script(fs.readFileSync(path.join(root, file), "utf8"), { filename: file }); }
  catch (error) { errors.push(`${file}: JavaScript syntax: ${error.message}`); }
}

const cssFiles = files.filter(f => f.endsWith(".css"));
for (const file of cssFiles) {
  const source = fs.readFileSync(path.join(root, file), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
  const opens = (source.match(/{/g) || []).length;
  const closes = (source.match(/}/g) || []).length;
  if (opens !== closes) errors.push(`${file}: unbalanced CSS braces (${opens} open, ${closes} close)`);
}

const sitemapPath = path.join(root, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  for (const match of xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/gi)) {
    const url = new URL(match[1]);
    const target = decodeURIComponent(url.pathname.replace(/^\/+/, ""));
    if (target && !fileSet.has(target)) errors.push(`sitemap.xml: missing page ${url.pathname}`);
  }
} else errors.push("sitemap.xml: missing");

const swPath = path.join(root, "sw.js");
if (fs.existsSync(swPath)) {
  const sw = fs.readFileSync(swPath, "utf8");
  const block = sw.match(/const CORE\s*=\s*\[([\s\S]*?)\];/);
  if (!block) errors.push("sw.js: CORE cache list not found");
  else {
    for (const match of block[1].matchAll(/["']([^"']+)["']/g)) {
      const item = match[1];
      if (item === "./") continue;
      if (!fileSet.has(item)) errors.push(`sw.js: CORE cache item missing: ${item}`);
    }
  }
}

console.log(`Site audit: ${htmlFiles.length} HTML pages, ${jsFiles.length} JavaScript files, ${cssFiles.length} CSS files, ${localRefs} local references.`);
if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const warning of warnings) console.log(` - ${warning}`);
}
if (errors.length) {
  console.error(`FAILED: ${errors.length} issue(s)`);
  for (const error of errors) console.error(` - ${error}`);
  process.exitCode = 1;
} else {
  console.log("PASS: links, JavaScript syntax, CSS structure, sitemap and offline cache list.");
}
