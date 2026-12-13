import i18next from "i18next";

import ar from "@/locales/ar.json";
import en from "@/locales/en.json";

export const LANGUAGES = ["en", "ar"];
export const DEFAULT_LANGUAGE = "en";

export const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

export function normalizeLanguage(language) {
  return LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE;
}

export function directionOf(language) {
  return normalizeLanguage(language) === "ar" ? "rtl" : "ltr";
}

/**
 * Every request gets its own i18next instance so the language read from the
 * cookie on the server matches the one the client hydrates with.
 */
export function createI18n(language = DEFAULT_LANGUAGE) {
  const instance = i18next.createInstance();

  instance.init({
    lng: normalizeLanguage(language),
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: LANGUAGES,
    resources,
    interpolation: { escapeValue: false },
    initAsync: false,
  });

  return instance;
}
