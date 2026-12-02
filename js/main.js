(function () {
  "use strict";

  var MOBILE_NAV_MAX = 1023;

  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  var label = toggle && toggle.querySelector("[data-menu-label]");
  var iconOpen = toggle && toggle.querySelector(".menu-toggle__icon--open");
  var iconClose = toggle && toggle.querySelector(".menu-toggle__icon--close");

  if (!toggle || !nav) {
    return;
  }

  function isMobileNav() {
    return window.matchMedia("(max-width: " + MOBILE_NAV_MAX + "px)").matches;
  }

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");

    if (label) {
      label.textContent = open ? "Stäng meny" : "Öppna meny";
    }

    if (iconOpen) {
      iconOpen.hidden = open;
    }

    if (iconClose) {
      iconClose.hidden = !open;
    }
  }

  function closeMenu(options) {
    var wasOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(false);

    if (wasOpen && options && options.restoreFocus) {
      toggle.focus();
    }
  }

  function openMenu() {
    setOpen(true);
  }

  function syncViewport() {
    if (!isMobileNav()) {
      closeMenu();
    }
  }

  toggle.addEventListener("click", function () {
    var expanded = toggle.getAttribute("aria-expanded") === "true";
    if (expanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
    }
  });

  nav.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    var link = target.closest("a");
    if (!link || !nav.contains(link)) {
      return;
    }

    if (link.getAttribute("aria-disabled") === "true") {
      return;
    }

    if (link.getAttribute("href")) {
      closeMenu();
    }
  });

  window.addEventListener("resize", syncViewport);
  syncViewport();
})();
