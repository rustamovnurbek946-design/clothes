
import i18n from "i18next";
import {  initReactI18next } from "react-i18next";
import enTranslator from "../locales/en/enTranslator.json";
import uzTranslator from "../locales/uz/uzTranslator.json";
import ruTranslator from "../locales/ru/ruTranslator.json";


i18n
  .use(initReactI18next) 
  .init({
    resources: {
      en: {
        translation: enTranslator
      },
      uz: {
        translation: uzTranslator
      },
      ru: {
        translation: ruTranslator
      }
    },
    lng: "en",
    fallbackLng: "en",

    interpolation: {
      escapeValue: false
    }
  });