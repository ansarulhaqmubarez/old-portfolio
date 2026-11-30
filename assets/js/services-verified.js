/* Verified skills page: display only tools recorded in the owner's approved content. */
(function () {
  "use strict";
  var root = document.getElementById("services");
  if (!root) return;
  var SITE = window.SITE || {};
  var lang = function () { return document.documentElement.lang === "fa" ? "fa" : "en"; };
  var copy = {
    fa: {
      eyebrow: "مهارت‌ها و ابزارها",
      title: "ابزارهایی که در مسیر خلاقیت و ساخت استفاده می‌کنم",
      lead: "این صفحه نام ابزارهای ثبت‌شده در پورتفولیو را نشان می‌دهد؛ سطح مهارت یا سابقهٔ کاری تأییدنشده‌ای به آن اضافه نشده است.",
      groups: [["تدوین و ویدیو", "ابزارهای تدوین و پس‌تولید"], ["طراحی گرافیک", "ابزارهای طراحی و تصویر"]],
      other: "ابزارهای دیگر ثبت‌شده",
      note: "برای دیدن نمونه‌های واقعی، گالری و صفحهٔ نمونه‌کارها را ببین.",
      works: "دیدن نمونه‌کارها",
      contact: "ارتباط و پرسش",
      tools: "ابزار"
    },
    en: {
      eyebrow: "Skills & tools",
      title: "Tools I use across creative work",
      lead: "This page lists tools recorded in the portfolio. It does not add unverified proficiency levels or work-history claims.",
      groups: [["Video editing", "Editing and post-production tools"], ["Graphic design", "Design and image tools"]],
      other: "Other listed tools",
      note: "Explore the gallery and portfolio to see the work itself.",
      works: "View portfolio",
      contact: "Contact",
      tools: "Tools"
    }
  };
  function node(tag, cls, value) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (value != null) e.textContent = value;
    return e;
  }
  function render() {
    var f = lang(), T = copy[f], skills = SITE.skills || {};
    root.textContent = "";
    var page = node("section", "sv-page");
    page.dir = f === "fa" ? "rtl" : "ltr";
    var head = node("header", "sv-head");
    head.appendChild(node("p", "sv-eyebrow", T.eyebrow));
    head.appendChild(node("h1", "ph1", T.title));
    head.appendChild(node("p", "sv-lead", T.lead));
    page.appendChild(head);
    var grid = node("div", "sv-grid");
    [["video", T.groups[0]], ["design", T.groups[1]]].forEach(function (entry) {
      var list = Array.isArray(skills[entry[0]]) ? skills[entry[0]] : [];
      if (!list.length) return;
      var card = node("article", "sv-card");
      card.appendChild(node("span", "sv-card-k", T.tools));
      card.appendChild(node("h2", "", entry[1][0]));
      card.appendChild(node("p", "sv-card-desc", entry[1][1]));
      var ul = node("ul", "sv-tags");
      list.forEach(function (item) {
        if (Array.isArray(item) && item[1]) ul.appendChild(node("li", "", String(item[1])));
      });
      card.appendChild(ul);
      grid.appendChild(card);
    });
    if (grid.children.length) page.appendChild(grid);
    var extras = Array.isArray(SITE.cvTools) ? SITE.cvTools.filter(Boolean) : [];
    if (extras.length) {
      var other = node("section", "sv-extra");
      other.appendChild(node("h2", "", T.other));
      var ul2 = node("ul", "sv-tags sv-tags-extra");
      extras.forEach(function (item) { ul2.appendChild(node("li", "", String(item))); });
      other.appendChild(ul2);
      page.appendChild(other);
    }
    var foot = node("div", "sv-foot");
    foot.appendChild(node("p", "", T.note));
    var links = node("div", "sv-actions");
    var work = node("a", "btn go", T.works); work.href = "works.html";
    var contact = node("a", "btn", T.contact); contact.href = "contact.html";
    links.appendChild(work); links.appendChild(contact); foot.appendChild(links);
    page.appendChild(foot);
    root.appendChild(page);
  }
  render();
  new MutationObserver(function (records) {
    if (records.some(function (r) { return r.attributeName === "lang"; })) render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
