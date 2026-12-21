// import i18next from "i18next";
// import {
//   DEFAULT_LANGUAGE,
//   LANGUAGES,
//   normalizeLanguage,
//   resources,
// } from "./i18n/config";


// /**
//  * Every request gets its own i18next instance so the language read from the
//  * cookie on the server matches the one the client hydrates with. Visitors
//  * without a saved choice get DEFAULT_LANGUAGE (Arabic); the choice is
//  * saved in the cookie whenever the user switches language.
//  */
// export function createI18n2(language = DEFAULT_LANGUAGE) {
//   const instance = i18next.createInstance();

//   instance.init({
//     lng: normalizeLanguage(language),
//     fallbackLng: DEFAULT_LANGUAGE,
//     supportedLngs: LANGUAGES,
//     resources,
//     interpolation: { escapeValue: false },
//     initAsync: false,
//   });

//   return instance;
// }
