// Drives Google's website translator from our own language picker.
// Google's widget is loaded invisibly; the chosen language is kept in the
// "googtrans" cookie, which Google reads to translate every page.
import { useEffect, useState } from "react";
import languages from "../data/v2/languages";

const LANGUAGE_EVENT = "cilc:languagechange";
const SCRIPT_URL =
  "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

export const getCurrentLanguage = () => {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return match ? decodeURIComponent(match[1]) : "en";
};

// Google may set the cookie on the bare host or on the parent domain,
// so write and clear it on both.
const writeLanguageCookie = (value, expires = "") => {
  const { hostname } = window.location;
  document.cookie = `googtrans=${value}; path=/${expires}`;
  if (hostname !== "localhost" && !/^[\d.]+$/.test(hostname)) {
    document.cookie = `googtrans=${value}; path=/; domain=.${hostname}${expires}`;
  }
};

// Google Translate replaces text nodes with its own <font> elements, which
// makes React crash when it later updates or removes the original nodes.
// Tolerate those mismatches instead (see facebook/react#11538).
const patchDomForTranslation = () => {
  if (Node.prototype.__cilcPatched) return;
  Node.prototype.__cilcPatched = true;

  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return removeChild.apply(this, arguments);
  };

  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return insertBefore.apply(this, arguments);
  };
};

// Safe to call many times; only loads the script once
export const loadGoogleTranslate = () => {
  if (window.__cilcTranslateLoaded) return;
  window.__cilcTranslateLoaded = true;

  patchDomForTranslation();

  const container = document.createElement("div");
  container.id = "google_translate_element";
  container.style.display = "none";
  document.body.appendChild(container);

  window.googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: languages
          .filter((language) => language.code !== "en")
          .map((language) => language.code)
          .join(","),
        autoDisplay: false,
      },
      "google_translate_element",
    );
  };

  const script = document.createElement("script");
  script.src = SCRIPT_URL;
  script.async = true;
  document.body.appendChild(script);
};

export const setLanguage = (code) => {
  if (code === getCurrentLanguage()) return;

  // Going back to English: clear the cookie and reload the original page
  if (code === "en") {
    writeLanguageCookie("", "; expires=Thu, 01 Jan 1970 00:00:00 GMT");
    window.location.reload();
    return;
  }

  writeLanguageCookie(`/en/${code}`);

  // Translate in place if Google's widget is ready, otherwise reload and let
  // it pick up the cookie on load
  const combo = document.querySelector(".goog-te-combo");
  if (combo) {
    combo.value = code;
    combo.dispatchEvent(new Event("change"));
    window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: code }));
  } else {
    window.location.reload();
  }
};

// Current language code, kept in sync across components
export const useLanguage = () => {
  const [language, setLanguageState] = useState(getCurrentLanguage);

  useEffect(() => {
    const handleChange = (e) => setLanguageState(e.detail);
    window.addEventListener(LANGUAGE_EVENT, handleChange);
    return () => window.removeEventListener(LANGUAGE_EVENT, handleChange);
  }, []);

  return language;
};
