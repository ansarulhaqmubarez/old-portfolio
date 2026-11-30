/* Home: work experience and education. Shows ONLY rows the owner publishes in the admin resume table (site_resume, kinds experience/education).
   Nothing from the built-in content file is shown: the owner has not confirmed those entries yet (HANDOFF/OWNER_DATA.md). Sections stay hidden until rows exist. */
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
const rows = { experience: [], education: [] };
function draw() {
  Object.keys(KIND).forEach(k => {
    const sec = document.getElementById(KIND[k].sec), list = document.getElementById(KIND[k].list); if (!sec || !list) return;
    const items = rows[k].map(KIND[k].card).filter(c => c.h);
    sec.hidden = !items.length;
    list.innerHTML = items.map(c => `<li class="xp-i"><span class="xp-d" aria-hidden="true"></span><div class="xp-c">${c.w ? `<span class="xp-w">${esc(c.w)}</span>` : ""}<h3>${esc(c.h)}</h3>${c.r ? `<p class="xp-r">${esc(c.r)}</p>` : ""}${c.t ? `<p class="xp-t">${esc(c.t)}</p>` : ""}</div></li>`).join("");
  });
}
draw();
new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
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
