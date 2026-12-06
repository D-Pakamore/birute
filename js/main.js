(function () {
  "use strict";

  var MOBILE_NAV_MAX = 1099;
  var SECTION_IDS = {
    top: true,
    main: true,
    services: true,
    about: true,
    contact: true
  };

  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  var label = toggle && toggle.querySelector("[data-menu-label]");
  var iconOpen = toggle && toggle.querySelector(".menu-toggle__icon--open");
  var iconClose = toggle && toggle.querySelector(".menu-toggle__icon--close");

  function prefersReducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (error) {
      return false;
    }
  }

  function isMobileNav() {
    return window.matchMedia("(max-width: " + MOBILE_NAV_MAX + "px)").matches;
  }

  function updateMenuLabel(open) {
    if (!label) {
      return;
    }
    var text = open ? label.getAttribute("data-menu-close") : label.getAttribute("data-menu-open");
    if (typeof text === "string" && text) {
      label.textContent = text;
    }
  }

  function setOpen(open) {
    if (!toggle || !nav) {
      return;
    }

    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    updateMenuLabel(open);

    if (iconOpen) {
      iconOpen.hidden = open;
    }

    if (iconClose) {
      iconClose.hidden = !open;
    }
  }

  function closeMenu(options) {
    if (!toggle) {
      return;
    }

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
    if (!document.documentElement.classList.contains("js-nav")) {
      return;
    }

    if (!isMobileNav()) {
      closeMenu();
    }
  }

  function focusTarget(element) {
    if (!element) {
      return;
    }

    var focusEl = element;
    if (element.id === "top" || element === document.body) {
      focusEl = document.querySelector(".site-logo") || element;
    } else if (element.id === "main") {
      focusEl = element;
    } else {
      focusEl = element.querySelector("h1, h2, h3, [tabindex]") || element;
    }

    if (!focusEl.hasAttribute("tabindex") && focusEl.tabIndex < 0) {
      focusEl.setAttribute("tabindex", "-1");
    }

    try {
      focusEl.focus({ preventScroll: true });
    } catch (error) {
      focusEl.focus();
    }
  }

  function scrollToElement(element) {
    if (!element) {
      return;
    }

    try {
      element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    } catch (error) {
      element.scrollIntoView(true);
    }

    focusTarget(element);
  }

  function isUnmodifiedPrimaryClick(event) {
    if (event.defaultPrevented) {
      return false;
    }

    if (typeof event.button === "number" && event.button !== 0) {
      return false;
    }

    return !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
  }

  function resolveSameDocumentTarget(anchor) {
    if (!(anchor instanceof HTMLAnchorElement)) {
      return null;
    }

    var href = anchor.getAttribute("href");
    if (!href || href.charAt(0) !== "#") {
      return null;
    }

    var id = href.slice(1);
    if (!id || !Object.prototype.hasOwnProperty.call(SECTION_IDS, id)) {
      return null;
    }

    try {
      if (anchor.origin && anchor.origin !== window.location.origin) {
        return null;
      }
      if (anchor.pathname && anchor.pathname !== window.location.pathname) {
        return null;
      }
    } catch (error) {
      /* ignore */
    }

    return document.getElementById(id);
  }

  function enhanceSectionNavigation() {
    document.addEventListener("click", function (event) {
      if (!isUnmodifiedPrimaryClick(event)) {
        return;
      }

      var target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      var anchor = target.closest("a[href^='#']");
      if (!anchor || !document.documentElement.contains(anchor)) {
        return;
      }

      var destination = resolveSameDocumentTarget(anchor);
      if (!destination) {
        return;
      }

      event.preventDefault();

      if (nav && nav.contains(anchor)) {
        closeMenu();
      }

      scrollToElement(destination);
    });
  }

  function enhanceNavigation() {
    if (!toggle || !nav) {
      enhanceSectionNavigation();
      return;
    }

    toggle.hidden = false;
    document.documentElement.classList.remove("no-js");
    document.documentElement.classList.add("js-nav");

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

    window.addEventListener("resize", syncViewport);
    syncViewport();
    enhanceSectionNavigation();
  }

  enhanceNavigation();
})();
