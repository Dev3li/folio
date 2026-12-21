// "use client";

// import { useEffect, useState } from "react";
// import { I18nextProvider } from "react-i18next";
// import {
//   createI18n,
//   DEFAULT_LANGUAGE,
//   directionOf,
//   LANGUAGE_COOKIE,
//   normalizeLanguage,
// } from "@/lib/i18n/config";
// import {
//   createI18n2
// } from "@/lib/i18n";

// const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

// export function persistLanguage(language) {
//   const value = normalizeLanguage(language);
//   document.cookie = `${LANGUAGE_COOKIE}=${value}; path=/; max-age=${LANGUAGE_COOKIE_MAX_AGE}; samesite=lax`;
// }

// export default function I18nProvider({ initialLanguage = DEFAULT_LANGUAGE, children }) {
//   const [i18n] = useState(() => createI18n(initialLanguage));
//   const [language, setLanguage] = useState(() =>
//     normalizeLanguage(initialLanguage),
//   );

//   useEffect(() => {
//     const onChange = (nextLanguage) => {
//       const value = normalizeLanguage(nextLanguage);
//       setLanguage(value);
//       persistLanguage(value);
//     };

//     i18n.on("languageChanged", onChange);
//     return () => i18n.off("languageChanged", onChange);
//   }, [i18n]);

//   // Seed the cookie on first visit so the default (or cookie-provided)
//   // language is saved even before the user toggles.
//   useEffect(() => {
//     persistLanguage(i18n.language);
//   }, [i18n]);

//   // No dependency array: sync after every commit. React re-applies the
//   // server-rendered <title> when the languageChanged re-render lands,
//   // which would otherwise leave the tab title in the previous language.
//   useEffect(() => {
//     const root = document.documentElement;

//     root.lang = language;
//     root.dir = directionOf(language);
//     document.title = i18n.t("meta.title");
//     document
//       .querySelector('meta[name="description"]')
//       ?.setAttribute("content", i18n.t("meta.description"));
//   });

//   return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
// }
