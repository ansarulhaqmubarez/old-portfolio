/* Sets language/direction before first paint so RTL pages do not shift when app.js runs (CLS fix). Mirrors app.js logic. */
(function () {
  try {
    var R = document.documentElement, l = "fa", s = localStorage.getItem("am-lang");
    if (s === "en" || s === "fa") l = s;
    R.lang = l; R.dir = l === "fa" ? "rtl" : "ltr";
    var g = localStorage.getItem("am-grad"); if (/^(aurora|sunset|emerald|violet|ocean)$/.test(g || "")) R.dataset.grad = g;
    if (localStorage.getItem("am-anim") === "off") R.dataset.anim = "off";
  } catch (e) {}
})();

/* Public display rules from the owner's 2026-11-30 decision.
   Unverified education, experience, draft projects and sample courses stay out of public rendering.
   The original records remain in the repository for future review; nothing is deleted here. */
(function () {
  try {
    if (/\/admin(\.html)?\/?$/.test(location.pathname)) return;
    var HIDE = ["education", "experience", "projects", "courses"];
    function apply(S) {
      try {
        if (!S || typeof S !== "object" || S.__publicFiltered) return S;
        HIDE.forEach(function (k) { if (k in S) S[k] = []; });
        /* Only the four owner-confirmed certificates are public; draft scans stay private. */
        if (Array.isArray(S.certs)) S.certs = S.certs.filter(function (c) { return c && /^confirmed-/.test(c.id || "") && c.title && c.issuer; });
        if (Array.isArray(S.banners)) S.banners = S.banners.filter(function (b) { return !(b && b.id === "b2"); });
        Object.defineProperty(S, "__publicFiltered", { value: true });
      } catch (e) {}
      return S;
    }
    var store;
    Object.defineProperty(window, "SITE", {
      configurable: true, enumerable: true,
      get: function () { return store; },
      set: function (v) { store = apply(v); }
    });
  } catch (e) {}
})();
