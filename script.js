(function () {
  "use strict";

  // Fallback when neither the stored nor the browser language is supported.
  var DEFAULT_LANGUAGE = "en";
  var SUPPORTED_LANGUAGES = ["en", "de", "pl"];
  var LANGUAGE_KEY = "hireme.language";
  var THEME_KEY = "mui-mode";
  var ORG_URL = "https://github.com/HireMeOrganisation";
  var translations = window.HIREME_I18N || {};
  var currentYear = String(new Date().getFullYear());

  function isSupportedLanguage(value) {
    return SUPPORTED_LANGUAGES.indexOf(value) !== -1;
  }

  function getPath(object, path) {
    var parts = path.split(".");
    var value = object;
    for (var i = 0; i < parts.length; i += 1) {
      if (value == null || typeof value !== "object") return undefined;
      value = value[parts[i]];
    }
    return value;
  }

  function translate(language, key) {
    var value = getPath(translations[language] || {}, key);
    if (typeof value !== "string") {
      value = getPath(translations[DEFAULT_LANGUAGE] || {}, key);
    }
    return typeof value === "string" ? value : key;
  }

  function interpolate(text) {
    return text.replace(/\{\{\s*year\s*\}\}/g, currentYear);
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Replaces the <orgLink>…</orgLink> placeholder from the shared translations
  // with a safe external link, escaping everything else.
  function renderDescription(text) {
    return escapeHtml(text).replace(
      /&lt;orgLink&gt;(.*?)&lt;\/orgLink&gt;/g,
      function (_match, label) {
        return (
          '<a class="inline-link" href="' +
          ORG_URL +
          '" target="_blank" rel="noopener noreferrer">' +
          label +
          "</a>"
        );
      },
    );
  }

  function detectLanguage() {
    try {
      var stored = localStorage.getItem(LANGUAGE_KEY);
      if (isSupportedLanguage(stored)) return stored;
    } catch (error) {
      // localStorage can be unavailable (private mode, blocked cookies).
    }

    var candidates =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language];
    for (var i = 0; i < candidates.length; i += 1) {
      var base = String(candidates[i] || "")
        .toLowerCase()
        .split(/[-_]/)[0];
      if (isSupportedLanguage(base)) return base;
    }
    return DEFAULT_LANGUAGE;
  }

  var languageButton = document.getElementById("language-button");
  var languageMenu = document.getElementById("language-menu");
  var languageSwitcher = languageButton
    ? languageButton.closest(".language-switcher")
    : null;
  var languageItems = languageMenu
    ? Array.prototype.slice.call(languageMenu.querySelectorAll("[data-lang]"))
    : [];

  function applyLanguage(language, persist) {
    if (!isSupportedLanguage(language)) language = DEFAULT_LANGUAGE;
    var bundle = translations[language] || {};
    if (!Object.keys(bundle).length) language = DEFAULT_LANGUAGE;

    document.documentElement.lang = language;

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n]"),
      function (element) {
        element.textContent = interpolate(
          translate(language, element.getAttribute("data-i18n")),
        );
      },
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n-html]"),
      function (element) {
        element.innerHTML = renderDescription(
          interpolate(
            translate(language, element.getAttribute("data-i18n-html")),
          ),
        );
      },
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n-alt]"),
      function (element) {
        element.setAttribute(
          "alt",
          interpolate(
            translate(language, element.getAttribute("data-i18n-alt")),
          ),
        );
      },
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n-aria-label]"),
      function (element) {
        element.setAttribute(
          "aria-label",
          interpolate(
            translate(language, element.getAttribute("data-i18n-aria-label")),
          ),
        );
      },
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n-title]"),
      function (element) {
        element.setAttribute(
          "title",
          interpolate(
            translate(language, element.getAttribute("data-i18n-title")),
          ),
        );
      },
    );

    languageItems.forEach(function (item) {
      item.setAttribute(
        "aria-checked",
        item.getAttribute("data-lang") === language ? "true" : "false",
      );
    });

    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        interpolate(translate(language, "home.hero.subtitle")),
      );
    }

    if (persist) {
      try {
        localStorage.setItem(LANGUAGE_KEY, language);
      } catch (error) {
        // Ignore storage failures.
      }
    }
  }

  function setMenuOpen(open, focusButton) {
    if (!languageButton || !languageMenu) return;
    languageMenu.hidden = !open;
    languageButton.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      var selected =
        languageItems.filter(function (item) {
          return item.getAttribute("aria-checked") === "true";
        })[0] || languageItems[0];
      if (selected) selected.focus();
    } else if (focusButton) {
      languageButton.focus();
    }
  }

  if (languageButton && languageMenu) {
    languageButton.addEventListener("click", function () {
      setMenuOpen(languageMenu.hidden, false);
    });

    languageItems.forEach(function (item) {
      item.addEventListener("click", function () {
        applyLanguage(item.getAttribute("data-lang"), true);
        setMenuOpen(false, true);
      });
    });

    document.addEventListener("click", function (event) {
      if (
        !languageMenu.hidden &&
        languageSwitcher &&
        !languageSwitcher.contains(event.target)
      ) {
        setMenuOpen(false, false);
      }
    });

    document.addEventListener("focusin", function (event) {
      if (
        !languageMenu.hidden &&
        languageSwitcher &&
        !languageSwitcher.contains(event.target)
      ) {
        setMenuOpen(false, false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (languageMenu.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false, true);
        return;
      }

      var index = languageItems.indexOf(document.activeElement);
      if (index === -1) return;

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        var step = event.key === "ArrowDown" ? 1 : -1;
        var next = (index + step + languageItems.length) % languageItems.length;
        languageItems[next].focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        languageItems[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        languageItems[languageItems.length - 1].focus();
      }
    });
  }

  var themeButton = document.getElementById("theme-button");
  var darkMedia =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredTheme() {
    try {
      var stored = localStorage.getItem(THEME_KEY);
      return stored === "light" || stored === "dark" ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function currentTheme() {
    var stored = getStoredTheme();
    if (stored) return stored;
    return darkMedia && darkMedia.matches ? "dark" : "light";
  }

  function setTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (error) {
        // Ignore storage failures.
      }
    }
  }

  if (themeButton) {
    // Keep the inline head script and this script in agreement.
    document.documentElement.dataset.theme = currentTheme();
    themeButton.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  if (darkMedia) {
    var onSystemThemeChange = function (event) {
      if (!getStoredTheme()) {
        setTheme(event.matches ? "dark" : "light", false);
      }
    };
    if (darkMedia.addEventListener) {
      darkMedia.addEventListener("change", onSystemThemeChange);
    } else if (darkMedia.addListener) {
      darkMedia.addListener(onSystemThemeChange);
    }
  }

  applyLanguage(detectLanguage(), false);
})();
