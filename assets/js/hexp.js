/* Home: work experience, education and featured certificates. Source: window.SITE (data/content.js, confirmed real by the owner); rows published in the admin resume table (site_resume) replace the built-in list when present. Empty = section hidden. */
(() => {
"use strict";
const S = window.SITE || {};
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lang = () => document.documentElement.lang === "en" ? "en" : "fa";
const tx = v => (v && typeof v === "object") ? (v[lang()] || v.fa || v.en || "") : (v || "");
const KIND = {
  experience: { sec: "experience", list: "xpList", card: x => ({ w: tx(x.when), h: x.org, r: tx(x.role), t: tx(x.text) }) },
  education: { sec: "education", list: "edList", card: x => ({ w: tx(x.status), h: tx(x.school), r: tx(x.field), t: "" }) }
};
// Public resume rows are empty by default; only non-hidden records from the admin resume table are published.
const rows = { experience: [], education: [] };
function draw() {
  Object.keys(KIND).forEach(k => {
    const sec = document.getElementById(KIND[k].sec), list = document.getElementById(KIND[k].list); if (!sec || !list) return;
    const items = rows[k].map(KIND[k].card).filter(c => c.h);
    sec.hidden = !items.length;
    list.innerHTML = items.map(c => `<li class="xp-i"><span class="xp-d" aria-hidden="true"></span><div class="xp-c">${c.w ? `<span class="xp-w">${esc(c.w)}</span>` : ""}<h3>${esc(c.h)}</h3>${c.r ? `<p class="xp-r">${esc(c.r)}</p>` : ""}${c.t ? `<p class="xp-t">${esc(c.t)}</p>` : ""}</div></li>`).join("");
  });
}
const ICON = '<span class="ct-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></svg></span>';
function certs() {
  const sec = document.getElementById("certs-home"), list = document.getElementById("ctList"); if (!list || !sec) return;
  const all = (Array.isArray(S.certs) ? S.certs : []).filter(c => c && c.public === true && tx(c.title));
  sec.hidden = !all.length;
  const one = all.map(c => `<li class="ct-i">${ICON}<div><b>${esc(tx(c.issuer))}</b><span>${esc(tx(c.title))}</span></div></li>`).join("");
  list.classList.toggle("ct-mq", all.length > 4);
  list.style.setProperty("--ct-dur", Math.max(30, all.length * 4) + "s");
  list.innerHTML = all.length > 4 ? one + one.replace(/<li /g, '<li aria-hidden="true" ') : one;
}
const SKG = { video: ["Film and editing", "فیلم و تدوین"], design: ["Graphic design", "طراحی گرافیک"], code: ["Programming", "برنامه‌نویسی"], web: ["Web", "وب"] };
function skills() {
  const sec = document.getElementById("skills-home"), box = document.getElementById("skGrid"); if (!sec || !box) return;
  const sk = S.skills && typeof S.skills === "object" ? S.skills : {}, keys = Object.keys(sk).filter(k => Array.isArray(sk[k]) && sk[k].length);
  sec.hidden = !keys.length;
  box.innerHTML = keys.map(k => `<div class="sk-g"><h3>${esc((SKG[k] || [k, k])[lang() === "en" ? 0 : 1])}</h3><ul>${sk[k].map(t => `<li><span class="sk-ab">${esc(t[0])}</span><span>${esc(t[1])}</span></li>`).join("")}</ul></div>`).join("");
}
draw(); certs(); skills();
new MutationObserver(() => { draw(); certs(); skills(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
try {
  const u = String(S.supabaseUrl || "").replace(/\/$/, ""), k = S.supabaseAnonKey;
  if (/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(u) && k) fetch(u + "/rest/v1/site_resume?select=id,kind,data,position,hidden&order=position.asc,created_at.asc&limit=200", { headers: { apikey: k, Accept: "application/json" } })
    .then(r => r.ok ? r.json() : null).then(j => {
      if (!Array.isArray(j)) return;
      Object.keys(KIND).forEach(kind => { rows[kind] = j.filter(r => r && r.kind === kind && /^[a-z0-9_-]{1,40}$/.test(r.id) && !r.hidden && r.data && typeof r.data === "object").map(r => Object.assign({}, r.data, { id: r.id })); });
      draw();
    }).catch(() => {});
} catch (e) {}
})();
