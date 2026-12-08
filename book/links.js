
/* IA book page links v1 (Dec 7, 2026): every "Book Now" button goes to /book; booking links on location pages
   (city pages, the telehealth page, Locations cards, "Book <City>" menu links) go to /book?location=<city>. */
(function () {
  "use strict";
  var CITIES = ["conroe", "houston", "fulshear", "katy"];
  var path = location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  function pageLoc() {
    for (var i = 0; i < CITIES.length; i++) if (path.indexOf(CITIES[i]) > -1) return CITIES[i];
    if (/^\/(es\/)?telehealth$/.test(path)) return "tele";
    return null;
  }
  function cityIn(text) {
    text = (text || "").toLowerCase();
    for (var i = 0; i < CITIES.length; i++) if (text.indexOf(CITIES[i]) > -1) return CITIES[i];
    return null;
  }
  function target(a) {
    var href = a.getAttribute("href") || "";
    var rel = href.replace(location.origin, "");
    var text = (a.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    var isBookNow = text === "book now";
    var m = rel.match(/book-consultation\/?\?(?:[^#]*&)?location=([a-z]+)/i);
    if (m && CITIES.indexOf(m[1].toLowerCase()) > -1) return "/book?location=" + m[1].toLowerCase();
    var plainConsult = /^\/(es\/)?book-consultation\/?(\?source=[^#]*)?$/.test(rel);
    if (path === "/locations" || path === "/es/locations") {
      if (plainConsult || isBookNow) {
        var card = a.closest(".loc-card");
        var head = card && card.querySelector("h2,h3,h4");
        var c = head ? cityIn(head.textContent) : null;
        if (c) return "/book?location=" + c;
      }
    }
    var pl = pageLoc();
    if (pl && (isBookNow || plainConsult)) return "/book?location=" + pl;
    if (isBookNow) return "/book";
    return null;
  }
  function apply(a) {
    if (!a || !a.getAttribute || a.dataset.iaBookDone) return;
    var t = target(a);
    if (!t) return;
    a.setAttribute("href", t);
    a.removeAttribute("target");
    a.dataset.iaBookDone = "1";
  }
  function pass() { document.querySelectorAll("a[href]").forEach(apply); }
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[href]"); if (a) apply(a); }, true);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(pass, 0); });
  else setTimeout(pass, 0);
  window.addEventListener("load", pass);
})();
