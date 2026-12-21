import ar from "@/locales/ar.json";
import en from "@/locales/en.json";

export const LANGUAGES = ["en", "ar"];
export const DEFAULT_LANGUAGE = "ar";
export const LANGUAGE_COOKIE = "lang";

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
