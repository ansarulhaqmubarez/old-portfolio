/* Admin dashboard shell (presentation only). Re-arranges the sections that admin.js and the ad*.js modules render.
   It moves existing DOM nodes, so every module keeps working. No data or permissions are handled here. */
(() => {
"use strict";
if (document.body.dataset.page !== "admin") return;
try { if (!localStorage.getItem("am-lang")) localStorage.setItem("am-lang", "fa"); } catch (e) {}
let FA = true; try { FA = localStorage.getItem("am-lang") !== "en"; } catch (e) {}
const I = {
  home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  book: "M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h11",
  help: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01",
  check: "M5 12l5 5 9-10",
  chat: "M4 5h16v11H9l-5 4z",
  users: "M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-2a4 4 0 0 0-3-3.9M16 3.1a3.5 3.5 0 0 1 0 6.8",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  edit: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  img: "M3 5h18v14H3zM8 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M3 17l5-5 4 4 3-3 6 6",
  doc: "M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6",
  page: "M4 4h16v16H4zM4 9h16M9 9v11",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  paint: "M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-1.4-1-1.5-1-2.7 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z",
  news: "M5 5h13v14H5zM9 9h5M9 13h5M18 9h2v8a2 2 0 0 1-2 2",
  star: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z",
  save: "M5 4h12l3 3v13H5zM8 4v5h8M8 20v-6h8v6",
  rocket: "M5 19c0-3 2-4 2-4M14 4c4 0 6 2 6 6-3 3-5 4-8 5l-3-3c1-3 2-5 5-8zM9 12l3 3M5 15l-2 4 4-2",
  stats: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  out: "M9 4H5v16h4M16 8l4 4-4 4M20 12H9",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  moon: "M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"
};
const ic = k => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[k] || I.doc}"/></svg>`;
const T = (fa, en) => FA ? fa : en;
/* id -> selector that finds the section's inner container */
const GROUPS = [
  { t: T("نمای کلی", "Overview"), items: [
    { id: "overview", ic: "stats", t: T("آمار و تحلیل", "Stats and analytics"), d: T("وضعیت واقعی سایت و آکادمی در یک نگاه", "Live status of the site and academy"), s: ["#adMis", "#adAn"] },
    { id: "inbox", ic: "mail", t: T("صندوق پیام‌ها", "Inbox"), d: T("پیام‌هایی که از فرم تماس آمده است", "Messages from the contact form"), s: ["#adIn"] } ] },
  { t: T("آموزش", "Teaching"), items: [
    { id: "courses", ic: "book", t: T("دوره‌ها و درس‌ها", "Courses and lessons"), d: T("ساخت و ویرایش دوره، درس و لینک‌ها", "Create and edit courses, lessons and links"), s: ["#adCourses", "#adLinks"] },
    { id: "questions", ic: "help", t: T("سؤال‌ها و آزمون", "Questions and exams"), d: T("افزودن سؤال برای آزمونک و آزمون پایانی", "Add quiz and final-exam questions"), s: ["#adF", "#adQ"] },
    { id: "reviews", ic: "check", t: T("بررسی آزمون‌ها", "Exam review"), d: T("تأیید و صدور گواهی", "Approve and issue certificates"), s: ["#adRev"] },
    { id: "qa", ic: "chat", t: T("پرسش و پاسخ", "Questions and answers"), d: T("پرسش‌های دانشجویان در دوره‌ها", "Learner questions in courses"), s: ["#adQa"] },
    { id: "students", ic: "users", t: T("دانشجویان", "Students"), d: T("فهرست و وضعیت دانشجویان", "List and status of learners"), s: ["#adStu"] },
    { id: "protect", ic: "shield", t: T("امنیت دوره‌ها", "Course protection"), d: T("محافظت از محتوای دوره‌ها", "Protect course content"), s: ["#adSec"] } ] },
  { t: T("محتوا و سایت", "Content and site"), items: [
    { id: "cms", ic: "edit", t: T("متن‌ها و تماس", "Texts and contact"), d: T("ویرایش متن‌های سایت و اطلاعات تماس", "Edit site texts and contact details"), s: ["#adCms"] },
    { id: "portfolio", ic: "img", t: T("پورتفولیو و گالری", "Portfolio and gallery"), d: T("پروژه‌ها، کارها، پست‌ها و مقاله‌ها", "Projects, works, posts and articles"), s: ["#adPortfolio", "#adStudio"] },
    { id: "resume", ic: "doc", t: T("رزومه", "Resume"), d: T("تحصیلات و سوابق کاری", "Education and work history"), s: ["#adResume"] },
    { id: "pages", ic: "page", t: T("صفحه‌ساز", "Page builder"), d: T("ساخت صفحهٔ دلخواه", "Build a custom page"), s: ["#adPages"] },
    { id: "footer", ic: "link", t: T("لینک‌های فوتر", "Footer links"), d: T("لینک‌های پایین سایت", "Links at the bottom of the site"), s: ["#adFooter"] },
    { id: "events", ic: "cal", t: T("رویداد و ریلز", "Events and reels"), d: T("وبینار، رویداد و ویدیوهای کوتاه", "Webinars, events and short videos"), s: ["#adEvents", "#adReels"] },
    { id: "design", ic: "paint", t: T("ظاهر و افکت‌ها", "Look and effects"), d: T("تنظیم ظاهر سایت", "Adjust the look of the site"), s: ["#adDesign"] } ] },
  { t: T("ارتباط", "Audience"), items: [
    { id: "news", ic: "news", t: T("خبرنامه", "Newsletter"), d: T("ایمیل‌های ثبت‌شده", "Subscribed emails"), s: ["#adNews"] },
    { id: "feed", ic: "star", t: T("نظرها", "Feedback"), d: T("نظرهای بازدیدکنندگان؛ تأیید برای نمایش", "Visitor feedback; approve to show"), s: ["#adFeed"] } ] },
  { t: T("سیستم", "System"), items: [
    { id: "check", ic: "rocket", t: T("بررسی پیش از انتشار", "Pre-launch check"), d: T("بررسی آماده بودن سایت", "Check the site is ready"), s: ["#adCk"] },
    { id: "backup", ic: "save", t: T("پشتیبان‌گیری", "Backup and restore"), d: T("نسخهٔ پشتیبان و بازگردانی", "Backup and restore"), s: ["#adBk"] } ] }
];
const ALL = GROUPS.flatMap(g => g.items);
let active = (location.hash.match(/#p=([a-z]+)/) || [])[1] || "overview";
if (!ALL.some(x => x.id === active)) active = "overview";

function build(root) {
  const secs = [...root.children].filter(n => n.matches && n.matches("section.ac-sec"));
  if (secs.length < 6 || root.querySelector(".ad-app")) return;
  const find = sel => secs.find(s => s.querySelector(sel));
  const used = new Set();
  const app = document.createElement("div"); app.className = "ad-app";
  const side = document.createElement("nav"); side.className = "ad-side"; side.setAttribute("aria-label", T("بخش‌های مدیریت", "Admin sections"));
  const main = document.createElement("div"); main.className = "ad-main";
  const head = document.createElement("header"); head.className = "ad-head"; main.appendChild(head);
  GROUPS.forEach(g => {
    const gs = document.createElement("div"); gs.className = "ad-grp"; gs.innerHTML = `<p>${g.t}</p>`;
    g.items.forEach(it => {
      const nodes = it.s.map(find).filter(Boolean); if (!nodes.length) return;
      const panel = document.createElement("div"); panel.className = "ad-panel"; panel.dataset.p = it.id; panel.dataset.n = nodes.length; panel.hidden = true;
      nodes.forEach(n => { used.add(n); panel.appendChild(n); }); main.appendChild(panel);
      const b = document.createElement("button"); b.type = "button"; b.className = "ad-nv"; b.dataset.p = it.id; b.innerHTML = ic(it.ic) + `<span>${it.t}</span>`;
      b.onclick = () => show(it.id, true); gs.appendChild(b);
    });
    if (gs.children.length > 1) side.appendChild(gs);
  });
  const rest = secs.filter(s => !used.has(s));
  if (rest.length) { const panel = document.createElement("div"); panel.className = "ad-panel"; panel.dataset.p = "more"; panel.dataset.n = rest.length; panel.hidden = true; rest.forEach(n => panel.appendChild(n)); main.appendChild(panel);
    const gs = document.createElement("div"); gs.className = "ad-grp"; const b = document.createElement("button"); b.type = "button"; b.className = "ad-nv"; b.dataset.p = "more"; b.innerHTML = ic("doc") + `<span>${T("سایر", "More")}</span>`; b.onclick = () => show("more", true); gs.appendChild(b); side.appendChild(gs); ALL.push({ id: "more", t: T("سایر", "More"), d: "" }); }
  function show(id, push) {
    if (!main.querySelector(`.ad-panel[data-p="${id}"]`)) id = "overview";
    active = id;
    main.querySelectorAll(".ad-panel").forEach(p => p.hidden = p.dataset.p !== id);
    side.querySelectorAll(".ad-nv").forEach(b => b.classList.toggle("on", b.dataset.p === id));
    const it = ALL.find(x => x.id === id) || {}; head.innerHTML = `<h1>${it.t || ""}</h1><p>${it.d || ""}</p>`;
    if (push) { try { history.replaceState(null, "", "#p=" + id); } catch (e) {} window.scrollTo({ top: 0, behavior: "smooth" }); }
    const on = side.querySelector(".ad-nv.on"); if (on && innerWidth <= 900) side.scrollLeft = on.offsetLeft - side.clientWidth / 2 + on.offsetWidth / 2;
  }
  /* top bar */
  const top = document.createElement("div"); top.className = "ad-top";
  top.innerHTML = `<a class="ad-brand" href="index.html" aria-label="CineCode"><img src="assets/img/logo-mark.png" alt="" width="34" height="34"><b>CineCode</b><span>${T("پنل مدیریت", "Admin")}</span></a><span class="ad-sp"></span>
    <a class="ad-ib" href="index.html" target="_blank" rel="noopener">${ic("eye")}<span>${T("دیدن سایت", "View site")}</span></a>
    <button type="button" class="ad-ib" id="adTheme" aria-label="${T("حالت شب و روز", "Light or dark")}">${ic("moon")}</button>
    <button type="button" class="ad-ib" id="adLang" aria-label="Language">${ic("globe")}<span>${FA ? "EN" : "فارسی"}</span></button>
    <button type="button" class="ad-ib out" id="adOut">${ic("out")}<span>${T("خروج", "Sign out")}</span></button>`;
  root.replaceChildren(top, app); app.append(side, main);
  top.querySelector("#adTheme").onclick = () => { const b = document.getElementById("modeBtn"); if (b) b.click(); };
  top.querySelector("#adLang").onclick = () => { try { localStorage.setItem("am-lang", FA ? "en" : "fa"); } catch (e) {} location.reload(); };
  top.querySelector("#adOut").onclick = async () => { try { if (window.__SB && __SB.out) await __SB.out(); } catch (e) {} location.href = "auth.html"; };
  show(active, false);
}
const root = () => document.getElementById("admin");
const mo = new MutationObserver(() => { const r = root(); if (r) build(r); });
const start = () => { const r = root(); if (r) { mo.observe(r, { childList: true }); build(r); } };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
