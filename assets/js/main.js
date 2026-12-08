/* =========================================================================
   Syentia — site script

   ▶ YOUR LINKS: paste your real URLs below. That is the only edit needed.
     • calendly  — every "Book a call" button opens this link.
     • x / instagram / linkedin — the footer "Follow" column appears
                   automatically once at least one of these is set.
   ========================================================================= */
const SITE_LINKS = {
  calendly: "https://calendly.com/info-xenf",
  x: "https://x.com/YOUR-HANDLE",
  instagram: "https://www.instagram.com/YOUR-HANDLE",
  linkedin: "https://www.linkedin.com/company/YOUR-COMPANY",
};

(function () {
  "use strict";

  // A link counts as "set" once the YOUR-… placeholder has been replaced.
  function isSet(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url) && !/YOUR-/i.test(url);
  }

  /* ---- Configurable links ---- */
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    var url = SITE_LINKS[key];
    if (isSet(url)) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else if (key !== "calendly") {
      el.hidden = true; // hide social links that are not set yet
    }
  });

  var social = document.querySelector("[data-social]");
  if (social) {
    social.hidden = !social.querySelector("a[data-link]:not([hidden])");
  }

  /* ---- Mobile menu ---- */
  var button = document.querySelector(".menu-btn");
  var menu = document.getElementById("mobile-menu");

  if (button && menu) {
    var setOpen = function (open) {
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.hidden = !open;
    };

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    // Close after choosing a destination.
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    // Close with the Escape key and return focus to the button.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });

    // Reset when the window grows past the mobile breakpoint.
    var wide = window.matchMedia("(min-width: 901px)");
    var onChange = function (e) {
      if (e.matches) setOpen(false);
    };
    if (wide.addEventListener) wide.addEventListener("change", onChange);
    else if (wide.addListener) wide.addListener(onChange);
  }

  /* ---- Footer year ---- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
