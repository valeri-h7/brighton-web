import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import translationES from "./locales/Es/traduccion.json";
import translationEN from "./locales/En/translation.json";

const resources = {
  es: {
    translation: translationES,
  },
  en: {
    translation: translationEN,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "es", // Ingles
    fallbackLng: "es",

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;