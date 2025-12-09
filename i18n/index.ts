import { Locale } from "./config";
import enTranslations from "./translations/en.json";
import frTranslations from "./translations/fr.json";

const translations = {
  en: enTranslations,
  fr: frTranslations,
};

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export type TranslationKey = keyof typeof enTranslations;

