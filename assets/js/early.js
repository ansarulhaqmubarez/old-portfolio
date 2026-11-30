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

/* ===== Public hiding of unverified content (owner decision 2026-11-30, see HANDOFF/OWNER_DECISIONS_2026-11-30.md) =====
   NOTHING IS DELETED. data/content.js still holds every original item. When content.js sets window.SITE, this hook
   copies the hidden lists to window.SITE_PARKED and empties them for visitors. The admin panel is left untouched.
   To show an item again: remove its key from HIDE below (or delete this whole block). Guarded by try/catch. */
(function () {
  try {
    if (/\/admin(\.html)?\/?$/.test(location.pathname)) return;
    var HIDE = ["education", "experience", "projects", "courses"]; /* certs: owner asked 2026-11-30 to show all documents */
    /* Confirmed by the owner. Dates and links stay empty until he supplies them. No image yet, so img:false. */
    var NEW_CERTS = [
      { id: "c45", img: false, cat: "cs", title: "Introduction to HTML, CSS, & JavaScript", issuer: "IBM", year: 2026, date: "2026-11-26", verifyUrl: "" },
      { id: "c46", img: false, cat: "cs", title: "Introduction to AI", issuer: "Google", year: 2026, date: "2026-11-27", verifyUrl: "" },
      { id: "c47", img: false, cat: "cs", title: "Cybersecurity", issuer: "Google", year: null, date: "", verifyUrl: "" },
      { id: "c48", img: false, cat: "design", title: "Fundamentals of Graphic Design", issuer: "CalArts", year: null, date: "", verifyUrl: "" }
    ];
    var store;
    function apply(S) {
      try {
        if (!S || typeof S !== "object" || S.__parked) return S;
        var P = {};
        HIDE.forEach(function (k) { if (k in S) { P[k] = S[k]; S[k] = []; } });
        
        if (Array.isArray(S.banners)) {
          P.banners = S.banners.filter(function (b) { return b && b.id === "b2"; });
          S.banners = S.banners.filter(function (b) { return !(b && b.id === "b2"); });
        }
        if (Array.isArray(S.certs)) { var ids = {}; NEW_CERTS.forEach(function (x) { ids[x.id] = 1; }); S.certs = NEW_CERTS.concat(S.certs.filter(function (x) { return !ids[x.id]; })); } else S.certs = NEW_CERTS.slice();
        window.SITE_PARKED = P;
        Object.defineProperty(S, "__parked", { value: true });
      } catch (e) {}
      return S;
    }
    Object.defineProperty(window, "SITE", {
      configurable: true, enumerable: true,
      get: function () { return store; },
      set: function (v) { store = apply(v); }
    });
  } catch (e) {}
})();
