
    /* IA holiday promo v2 (Dec 7, 2026): first menu item linking to /holiday-promo. Remove this block and the mobile block below after Dec 24, 2026. */
    var iaHoliday = {
      label: document.documentElement.lang === "es" ? "Promoción navideña" : "Holiday Promo",
      href: "/holiday-promo"
    };
    desktopNav.insertAdjacentHTML("afterbegin", '<a class="ia-mega-holiday" href="' + iaHoliday.href + '">' + iaHoliday.label + '</a>');
    if (!document.getElementById("ia-holiday-css")) {
      var iaHolidayCss = document.createElement("style");
      iaHolidayCss.id = "ia-holiday-css";
      iaHolidayCss.textContent = "nav.links .ia-mega-holiday{color:#a87a22!important;font-weight:600;white-space:nowrap;text-decoration:none;align-self:center;display:inline-flex;align-items:center;height:auto;padding:6px 6px 6px 0;letter-spacing:.02em;line-height:1.2}.ia-mega-holiday:hover{text-decoration:underline}.m-nav a.ia-mobile-holiday{display:block;padding:16px 2px;font-size:12px;letter-spacing:.12em;font-weight:600;color:#a87a22!important;text-decoration:none;border-bottom:1px solid rgba(168,122,34,.25);background:none}";
      document.head.appendChild(iaHolidayCss);
    }
    /* Shown whenever the menu has room; the Online Care tab gives way first (iaFitOnlineCare), then this item if still needed. */
    function iaFitHoliday() {
      var h = desktopNav.querySelector(".ia-mega-holiday");
      if (!h) return;
      h.style.display = "";
      window.requestAnimationFrame(function () {
        if (desktopNav.scrollWidth > desktopNav.clientWidth + 1) h.style.display = "none";
      });
    }
    iaFitHoliday();
    window.addEventListener("resize", iaFitHoliday);
    window.addEventListener("load", iaFitHoliday);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(iaFitHoliday);
