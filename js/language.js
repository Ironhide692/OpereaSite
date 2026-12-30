/*
  English / Spanish switch.

  English is whatever is written inside each tag in index.html.
  Spanish is that tag's data-es attribute.
  The choice is remembered, and a link ending in ?lang=es opens in Spanish.

  Other scripts can use:
    getLanguage()                 -> "en" or "es"
    the "languagechanged" event   -> fires after the language switches
*/
(function () {
  "use strict";

  const STORAGE_KEY = "site-language";
  const button = document.getElementById("language-button");
  const translatable = document.querySelectorAll("[data-es]");

  // Keep a copy of the English text so we can switch back.
  translatable.forEach(function (element) {
    element.dataset.en = element.textContent;
  });

  // Saving can fail (for example in private browsing), so it is wrapped in try.
  function readSavedLanguage() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (error) { return null; }
  }
  function saveLanguage(language) {
    try { localStorage.setItem(STORAGE_KEY, language); } catch (error) { /* not important */ }
  }

  function setLanguage(language) {
    document.documentElement.lang = language;
    translatable.forEach(function (element) {
      element.textContent = element.dataset[language];
    });
    button.textContent = language === "en" ? "ES" : "EN";
    button.setAttribute("aria-label", language === "en" ? "Cambiar a español" : "Switch to English");
    document.dispatchEvent(new CustomEvent("languagechanged"));
  }

  window.getLanguage = function () {
    return document.documentElement.lang === "es" ? "es" : "en";
  };

  button.addEventListener("click", function () {
    const next = window.getLanguage() === "en" ? "es" : "en";
    setLanguage(next);
    saveLanguage(next);
  });

  const fromLink = new URLSearchParams(window.location.search).get("lang");
  if ((fromLink || readSavedLanguage()) === "es") {
    setLanguage("es");
  }
})();
