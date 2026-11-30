/* Home: work-experience timeline. Reads window.SITE.experience, then the admin-managed table site_resume (kind=experience) if it has rows. */
(() => {
"use strict";
const S = window.SITE || {}, list = document.getElementById("xpList"), sec = document.getElementById("experience");
if (!list || !sec) return;
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* Owner has not confirmed work history yet (HANDOFF/OWNER_DATA.md): show only rows the owner publishes through the admin table, never the built-in file. */
let rows = [];
const lang = () => document.documentElement.lang === "en" ? "en" : "fa";
const tx = v => (v && typeof v === "object") ? (v[lang()] || v.fa || v.en || "") : (v || "");
function draw() {
  const items = rows.filter(x => x && x.org);
  sec.hidden = !items.length;
  list.innerHTML = items.map(x => `<li class="xp-i"><span class="xp-d" aria-hidden="true"></span><div class="xp-c"><span class="xp-w">${esc(tx(x.when))}</span><h3>${esc(x.org)}</h3><p class="xp-r">${esc(tx(x.role))}</p>${tx(x.text) ? `<p class="xp-t">${esc(tx(x.text))}</p>` : ""}</div></li>`).join("");
}
draw();
new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
try {
  const u = String(S.supabaseUrl || "").replace(/\/$/, ""), k = S.supabaseAnonKey;
  if (/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(u) && k) fetch(u + "/rest/v1/site_resume?select=id,kind,data,position,hidden&kind=eq.experience&order=position.asc,created_at.asc&limit=100", { headers: { apikey: k, Accept: "application/json" } })
    .then(r => r.ok ? r.json() : null).then(j => {
      if (!Array.isArray(j) || !j.length) return;
      rows = j.filter(r => r && /^[a-z0-9_-]{1,40}$/.test(r.id) && !r.hidden && r.data && typeof r.data === "object").map(r => Object.assign({}, r.data, { id: r.id }));
      draw();
    }).catch(() => {});
} catch (e) {}
})();
