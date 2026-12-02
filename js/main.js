(function () {
  "use strict";

  var STORAGE_KEY = "berifors.language";
  var SUPPORTED = { sv: true, lt: true, en: true };
  var MOBILE_NAV_MAX = 1099;

  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  var label = toggle && toggle.querySelector("[data-menu-label]");
  var iconOpen = toggle && toggle.querySelector(".menu-toggle__icon--open");
  var iconClose = toggle && toggle.querySelector(".menu-toggle__icon--close");
  var langButtons = document.querySelectorAll(".lang-switch__btn");
  var metaDescription = document.querySelector('meta[name="description"]');

  var currentLang = "sv";
  var content = window.BERIFORS_CONTENT;

  function isMobileNav() {
    return window.matchMedia("(max-width: " + MOBILE_NAV_MAX + "px)").matches;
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

  function updateMenuLabel(open) {
    if (!label || !content) {
      return;
    }

    var key = open ? "a11y.menuClose" : "a11y.menuOpen";
    var text = resolve(key);
    if (text) {
      label.textContent = text;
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
    if (!isMobileNav()) {
      closeMenu();
    }
  }

  function resolve(key) {
    if (!content) {
      return null;
    }

    if (Object.prototype.hasOwnProperty.call(content.shared, key)) {
      return content.shared[key];
    }

    var locale = content.locales[currentLang] || content.locales.sv;
    if (Object.prototype.hasOwnProperty.call(locale, key)) {
      return locale[key];
    }

    if (Object.prototype.hasOwnProperty.call(content.locales.sv, key)) {
      return content.locales.sv[key];
    }

    return null;
  }

  function readStoredLang() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED[stored]) {
        return stored;
      }
    } catch (error) {
      /* ignore blocked storage */
    }
    return null;
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* ignore blocked storage */
    }
  }

  function readQueryLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var lang = params.get("lang");
      if (lang && SUPPORTED[lang]) {
        return lang;
      }
    } catch (error) {
      /* ignore */
    }
    return null;
  }

  function updateQueryLang(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* ignore history/URL issues */
    }
  }

  function applyShared() {
    if (!content) {
      return;
    }

    document.querySelectorAll("[data-shared]").forEach(function (el) {
      var value = resolve(el.getAttribute("data-shared"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-shared-alt]").forEach(function (el) {
      var value = resolve(el.getAttribute("data-shared-alt"));
      if (typeof value === "string") {
        el.setAttribute("alt", value);
      }
    });

    document.querySelectorAll("[data-shared-href]").forEach(function (el) {
      var value = resolve(el.getAttribute("data-shared-href"));
      if (typeof value === "string") {
        el.setAttribute("href", value);
      }
    });

    document.querySelectorAll("[data-shared-list]").forEach(function (el) {
      var items = resolve(el.getAttribute("data-shared-list"));
      if (!Array.isArray(items)) {
        return;
      }
      el.textContent = "";
      items.forEach(function (name) {
        var li = document.createElement("li");
        li.textContent = name;
        el.appendChild(li);
      });
    });

    document.querySelectorAll("[data-shared-address]").forEach(function (el) {
      var lines = resolve(el.getAttribute("data-shared-address"));
      if (!Array.isArray(lines)) {
        return;
      }
      el.textContent = "";
      lines.forEach(function (line) {
        var span = document.createElement("span");
        span.textContent = line;
        el.appendChild(span);
      });
    });

    var yearEl = document.querySelector("[data-copyright-year]");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function applyLocale(lang) {
    if (!content || !SUPPORTED[lang]) {
      lang = "sv";
    }

    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = resolve(el.getAttribute("data-i18n"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var value = resolve(el.getAttribute("data-i18n-aria-label"));
      if (typeof value === "string") {
        el.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var value = resolve(el.getAttribute("data-i18n-content"));
      if (typeof value === "string") {
        el.setAttribute("content", value);
      }
    });

    if (metaDescription) {
      var description = resolve("meta.description");
      if (description) {
        metaDescription.setAttribute("content", description);
      }
    }

    var title = resolve("meta.title");
    if (title) {
      document.title = title;
    }

    var slogan = document.querySelector("[data-footer-slogan]");
    if (slogan) {
      slogan.textContent = [resolve("values.trust"), resolve("values.care"), resolve("values.quality")].join(
        " · "
      );
    }

    langButtons.forEach(function (button) {
      var code = button.getAttribute("data-lang");
      var pressed = code === lang;
      button.setAttribute("aria-pressed", pressed ? "true" : "false");
      button.classList.toggle("is-active", pressed);
      if (content.shared.languages[code]) {
        button.setAttribute("aria-label", content.shared.languages[code]);
      }
    });

    var menuOpen = toggle && toggle.getAttribute("aria-expanded") === "true";
    updateMenuLabel(!!menuOpen);
  }

  function setLanguage(lang, options) {
    if (!SUPPORTED[lang]) {
      return;
    }

    applyLocale(lang);
    writeStoredLang(lang);

    if (!options || options.updateUrl !== false) {
      updateQueryLang(lang);
    }
  }

  function initLanguage() {
    if (!content) {
      return;
    }

    applyShared();

    var queryLang = readQueryLang();
    var storedLang = readStoredLang();
    var initial = queryLang || storedLang || "sv";
    setLanguage(initial, { updateUrl: !!queryLang || true });
  }

  if (toggle && nav) {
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

      if (target.closest(".lang-switch__btn")) {
        return;
      }

      var link = target.closest("a[href]");
      if (link && nav.contains(link)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", syncViewport);
    syncViewport();
  }

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var lang = button.getAttribute("data-lang");
      if (!lang || lang === currentLang) {
        return;
      }
      setLanguage(lang);
      button.focus();
    });
  });

  window.addEventListener("popstate", function () {
    var queryLang = readQueryLang();
    if (queryLang) {
      setLanguage(queryLang, { updateUrl: false });
    }
  });

  initLanguage();
})();
