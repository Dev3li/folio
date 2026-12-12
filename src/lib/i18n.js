import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// The original Vite project imported react-i18next in Skills.jsx but never
// installed or configured it, so `npm run build` failed on a missing module.
// This is the smallest setup that keeps that component working: one string,
// used for the "See my work" tooltip under the Skills heading.
i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  initImmediate: false,
  interpolation: { escapeValue: false },
  resources: {
    en: {
      translation: {
        hero: {
          seeWork: 'See my work',
        },
      },
    },
  },
});

export default i18n;
