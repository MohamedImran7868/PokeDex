import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { DEFAULT_LOCALE, readStoredLocale } from "./constants";
import { localeToHtmlLang } from "./config";
import { translationResources } from "./resources";

const initialLocale = readStoredLocale();

void i18n.use(initReactI18next).init({
  resources: translationResources,
  lng: initialLocale,
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: ["en", "ms", "zh", "ta"],
  nonExplicitSupportedLngs: true,
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

document.documentElement.lang = localeToHtmlLang(initialLocale);

export { i18n };
