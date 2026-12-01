/* v165 mobile header + full-screen drawer. Reads the live header so every label follows the language. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var drawer, btn, last;
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function txt(el) { var s = el.querySelector("span[data-k]") || el; return (s.textContent || "").trim(); }
  var IC = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    pen: '<path d="m12 19 7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
    play: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'
  };
  function svg(n) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + "</svg>"; }
  var MENU = [
    [null, [["index.html", "خانه", "Home", "home"], ["about.html", "دربارهٔ من", "About me", "user"]]],
    ["نمونه‌کارها", "Work", [["portfolio.html", "پورتفولیو", "Portfolio", "grid"], ["works.html", "همهٔ نمونه‌کارها", "All works", "pen"], ["graphics.html", "طراحی گرافیک", "Graphic design", "pen"], ["reels.html", "ریلز و ویدیو", "Reels and video", "play"]]],
    ["اعتبار و مهارت", "Credentials", [["certificates.html", "گواهی‌ها", "Certificates", "award"], ["services.html", "مهارت‌ها و ابزارها", "Skills and tools", "tool"], ["verify.html", "تأیید گواهی", "Verify a certificate", "shield"]]],
    ["بیشتر", "More", [["blog.html", "وبلاگ", "Blog", "doc"], ["events.html", "رویدادها", "Events", "cal"], ["faq.html", "پرسش‌های متداول", "FAQ", "help"]]]
  ];
  function build() {
    var en = document.documentElement.lang === "en", here = (location.pathname.split("/").pop() || "index.html");
    var h = MENU.map(function (g) {
      var items = g.length === 2 ? g[1] : g[2], title = g.length === 2 ? "" : (en ? g[1] : g[0]);
      return '<div class="nv-g">' + (title ? '<h3 class="nv-t">' + esc(title) + "</h3>" : "") + '<ul class="nv-l">' + items.map(function (i) {
        return '<li><a href="' + i[0] + '"' + (here === i[0] ? ' aria-current="page"' : "") + ">" + svg(i[3]) + "<span>" + esc(en ? i[2] : i[1]) + "</span></a></li>";
      }).join("") + "</ul></div>";
    }).join("");
    var su = $("#signin"), logged = su && !su.hidden && /account\.html/.test(su.getAttribute("href") || "");
    var acts = '<a class="btn go nv-cta" href="' + (logged ? esc(su.getAttribute("href")) : "contact.html") + '">' + svg("mail") + "<span>" + esc(logged ? (su.textContent || "").trim() : (en ? "Contact me" : "تماس با من")) + "</span></a>";
    var langs = $$("#langM button").map(function (b) { return '<button type="button" class="nvd-c" data-l="' + esc(b.dataset.l) + '" aria-pressed="' + (b.getAttribute("aria-checked") === "true") + '">' + esc((b.textContent || "").trim()) + "</button>"; }).join("");
    var tools = '<div class="nvd-t nv-tools">' + langs + '<button type="button" class="nvd-c" data-act="mode" aria-label="Theme">◐</button></div>';
    return acts + '<div class="nv-n" role="navigation" aria-label="Menu">' + h + "</div>" + tools;
  }
  function open() {
    if (!drawer) {
      drawer = document.createElement("div"); drawer.id = "nvd"; drawer.hidden = true; drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true"); drawer.setAttribute("aria-label", "Menu");
      document.body.appendChild(drawer);
      drawer.addEventListener("click", function (e) {
        var a = e.target.closest("a"); if (a) { close(true); return; }
        var c = e.target.closest("[data-l]"); if (c) { var o = $('#langM button[data-l="' + c.dataset.l + '"]'); if (o) o.click(); setTimeout(function () { drawer.innerHTML = shell(); }, 80); return; }
        if (e.target.closest("[data-act=mode]")) { var m = $("#modeBtn"); if (m) m.click(); return; }
        if (e.target.closest(".nvd-x") || e.target === drawer) close();
      });
    }
    last = document.activeElement; drawer.innerHTML = shell(); drawer.hidden = false;
    document.documentElement.classList.add("nvd-open"); btn.setAttribute("aria-expanded", "true");
    var f = $(".nvd-x", drawer); if (f) f.focus();
  }
  function shell() { return '<div class="nvd-p"><div class="nvd-h"><a class="nv-logo" href="index.html" aria-label="CineCode Academy"><img src="assets/img/logo-full.png" width="168" height="43" alt="CineCode Academy"></a><button type="button" class="nvd-x" aria-label="Close">✕</button></div>' + build() + "</div>"; }
  function close(keep) {
    if (!drawer || drawer.hidden) return; drawer.hidden = true; document.documentElement.classList.remove("nvd-open"); btn.setAttribute("aria-expanded", "false");
    if (!keep && last && last.focus) last.focus();
  }
  function ensure() {
    if (btn && document.contains(btn)) return;
    var t = $("#site-header .tools"); if (!t) return;
    btn = document.createElement("button"); btn.type = "button"; btn.className = "gt nvd-btn"; btn.id = "nvdBtn"; btn.setAttribute("aria-label", "Menu"); btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "nvd");
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    btn.onclick = function () { drawer && !drawer.hidden ? close() : open(); };
    t.appendChild(btn);
  }
  document.addEventListener("keydown", function (e) {
    if (!drawer || drawer.hidden) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") { var f = $$("a,button,summary", drawer).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  window.addEventListener("resize", function () { if (innerWidth >= 1000) close(true); });
  window.addEventListener("pageshow", function () { close(true); });
  function init() { ensure(); setTimeout(ensure, 400); setTimeout(ensure, 1500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
