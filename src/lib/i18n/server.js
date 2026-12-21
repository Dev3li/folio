import "server-only";
import i18next from "i18next";

import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  resources,
  normalizeLanguage,
} from "./config";

export async function getTranslation(language = DEFAULT_LANGUAGE) {
  const locale = normalizeLanguage(language);

  const instance = i18next.createInstance();

  await instance.init({
    lng: locale,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: LANGUAGES,
    resources,
    interpolation: { escapeValue: false },
  });

  return instance.getFixedT(locale, "translation");
}


/**
 * Server Translation Utility     
- server-only: بيمنع استخدام الملف بالخطأ داخل Client Components.
- createInstance(): بننشئ instance مستقلة لكل استدعاء، عشان اللغات ما تتداخلش بين الطلبات.
- await instance.init(): بنستنى تهيئة i18next قبل استخدام الترجمة.
- getFixedT(locale, "translation"): بيرجع دالة t ثابتة على اللغة المطلوبة.
 */