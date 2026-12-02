(function () {
  "use strict";

  var STORAGE_KEY = "berifors.language";
  var ALLOWED = ["sv", "lt", "en"];
  var MOBILE_NAV_MAX = 1099;
  var REQUIRED_LOCALE_KEYS = null;

  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  var langSwitch = document.getElementById("lang-switch");
  var label = toggle && toggle.querySelector("[data-menu-label]");
  var iconOpen = toggle && toggle.querySelector(".menu-toggle__icon--open");
  var iconClose = toggle && toggle.querySelector(".menu-toggle__icon--close");
  var langButtons = langSwitch ? langSwitch.querySelectorAll(".lang-switch__btn") : [];
  var metaDescription = document.querySelector('meta[name="description"]');

  var currentLang = "sv";
  var i18nReady = false;
  var content = null;

  function normalizeLang(raw) {
    if (typeof raw !== "string") {
      return null;
    }

    var value = raw.trim().toLowerCase();
    if (value === "se") {
      value = "sv";
    }

    for (var i = 0; i < ALLOWED.length; i += 1) {
      if (ALLOWED[i] === value) {
        return value;
      }
    }

    return null;
  }

  function isMobileNav() {
    return window.matchMedia("(max-width: " + MOBILE_NAV_MAX + "px)").matches;
  }

  function updateMenuLabel(open) {
    if (!label || !i18nReady || !content) {
      return;
    }

    var key = open ? "a11y.menuClose" : "a11y.menuOpen";
    var locale = content.locales[currentLang];
    if (locale && typeof locale[key] === "string") {
      label.textContent = locale[key];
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

  function enhanceNavigation() {
    if (!toggle || !nav) {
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

    nav.addEventListener("click", function (event) {
      var target = event.target;
      if (!(target instanceof Element)) {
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

  function collectRequiredLocaleKeys() {
    var keys = {};
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      keys[el.getAttribute("data-i18n")] = true;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      keys[el.getAttribute("data-i18n-aria-label")] = true;
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      keys[el.getAttribute("data-i18n-content")] = true;
    });
    keys["meta.title"] = true;
    keys["meta.description"] = true;
    keys["a11y.menuOpen"] = true;
    keys["a11y.menuClose"] = true;
    keys["values.trust"] = true;
    keys["values.care"] = true;
    keys["values.quality"] = true;
    return Object.keys(keys);
  }

  function validateContent(candidate) {
    if (!candidate || !candidate.shared || !candidate.locales) {
      return { ok: false, reason: "missing content root" };
    }

    var sharedChecks = [
      "company.name",
      "founder.name",
      "contact.phoneDisplay",
      "contact.phoneHref",
      "contact.email",
      "contact.emailHref",
      "contact.addressLines",
      "software.names"
    ];

    for (var s = 0; s < sharedChecks.length; s += 1) {
      var sharedKey = sharedChecks[s];
      if (!Object.prototype.hasOwnProperty.call(candidate.shared, sharedKey)) {
        return { ok: false, reason: "missing shared." + sharedKey };
      }
    }

    if (
      !Array.isArray(candidate.shared["contact.addressLines"]) ||
      !Array.isArray(candidate.shared["software.names"]) ||
      !candidate.shared.languages
    ) {
      return { ok: false, reason: "invalid shared arrays/languages" };
    }

    for (var i = 0; i < ALLOWED.length; i += 1) {
      var code = ALLOWED[i];
      if (!Object.prototype.hasOwnProperty.call(candidate.shared.languages, code)) {
        return { ok: false, reason: "missing language label " + code };
      }
      if (typeof candidate.shared.languages[code] !== "string" || !candidate.shared.languages[code]) {
        return { ok: false, reason: "empty language label " + code };
      }
    }

    if (!REQUIRED_LOCALE_KEYS) {
      REQUIRED_LOCALE_KEYS = collectRequiredLocaleKeys();
    }

    for (var l = 0; l < ALLOWED.length; l += 1) {
      var localeCode = ALLOWED[l];
      var locale = candidate.locales[localeCode];
      if (!locale) {
        return { ok: false, reason: "missing locale " + localeCode };
      }

      for (var k = 0; k < REQUIRED_LOCALE_KEYS.length; k += 1) {
        var key = REQUIRED_LOCALE_KEYS[k];
        if (!Object.prototype.hasOwnProperty.call(locale, key)) {
          return { ok: false, reason: localeCode + " missing " + key };
        }
        if (typeof locale[key] !== "string" || locale[key].length === 0) {
          return { ok: false, reason: localeCode + " empty " + key };
        }
      }
    }

    return { ok: true };
  }

  function readStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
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
      return normalizeLang(params.get("lang"));
    } catch (error) {
      return null;
    }
  }

  function resolveInitialLang() {
    return readQueryLang() || readStoredLang() || "sv";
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
    document.querySelectorAll("[data-shared]").forEach(function (el) {
      var key = el.getAttribute("data-shared");
      var value = content.shared[key];
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-shared-alt]").forEach(function (el) {
      var key = el.getAttribute("data-shared-alt");
      var value = content.shared[key];
      if (typeof value === "string") {
        el.setAttribute("alt", value);
      }
    });

    document.querySelectorAll("[data-shared-href]").forEach(function (el) {
      var key = el.getAttribute("data-shared-href");
      var value = content.shared[key];
      if (typeof value === "string") {
        el.setAttribute("href", value);
      }
    });

    document.querySelectorAll("[data-shared-list]").forEach(function (el) {
      var key = el.getAttribute("data-shared-list");
      var items = content.shared[key];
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
      var key = el.getAttribute("data-shared-address");
      var lines = content.shared[key];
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
    var locale = content.locales[lang];
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = locale[el.getAttribute("data-i18n")];
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", locale[el.getAttribute("data-i18n-aria-label")]);
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      el.setAttribute("content", locale[el.getAttribute("data-i18n-content")]);
    });

    if (metaDescription) {
      metaDescription.setAttribute("content", locale["meta.description"]);
    }

    document.title = locale["meta.title"];

    var slogan = document.querySelector("[data-footer-slogan]");
    if (slogan) {
      slogan.textContent = [locale["values.trust"], locale["values.care"], locale["values.quality"]].join(" · ");
    }

    langButtons.forEach(function (button) {
      var code = normalizeLang(button.getAttribute("data-lang"));
      var pressed = code === lang;
      button.setAttribute("aria-pressed", pressed ? "true" : "false");
      button.classList.toggle("is-active", pressed);
      if (code && content.shared.languages[code]) {
        button.setAttribute("aria-label", content.shared.languages[code]);
      }
    });

    var menuOpen = toggle && toggle.getAttribute("aria-expanded") === "true";
    updateMenuLabel(!!menuOpen);
  }

  function setLanguage(lang, options) {
    var normalized = normalizeLang(lang);
    if (!normalized || !i18nReady) {
      return false;
    }

    applyLocale(normalized);
    writeStoredLang(normalized);

    if (!options || options.updateUrl !== false) {
      updateQueryLang(normalized);
    }

    return true;
  }

  function enhanceI18n() {
    var candidate = window.BERIFORS_CONTENT;
    var validation = validateContent(candidate);
    if (!validation.ok) {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("[berifors i18n] content validation failed:", validation.reason);
      }
      if (langSwitch) {
        langSwitch.hidden = true;
      }
      return;
    }

    content = candidate;
    applyShared();
    i18nReady = true;

    if (langSwitch) {
      langSwitch.hidden = false;
    }

    document.documentElement.classList.remove("no-js");
    document.documentElement.classList.add("js-i18n");

    var initial = resolveInitialLang();
    setLanguage(initial, { updateUrl: true });

    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var next = normalizeLang(button.getAttribute("data-lang"));
        if (!next || next === currentLang) {
          button.focus();
          return;
        }

        var y = window.scrollY;
        setLanguage(next, { updateUrl: true });
        button.focus();
        window.scrollTo(0, y);
      });
    });

    window.addEventListener("popstate", function () {
      setLanguage(resolveInitialLang(), { updateUrl: false });
    });
  }

  enhanceNavigation();
  enhanceI18n();
})();
