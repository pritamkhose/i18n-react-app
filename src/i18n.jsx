import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend"; // Optional
import LanguageDetector from "i18next-browser-languagedetector"; // Optional

i18n
  .use(Backend) // Optional: for loading translations from files
  .use(LanguageDetector) // Optional: for detecting user's language
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    fallbackLng: "en", // Use 'en' if detected language is not available
    debug: true, // Enable debug mode for development
    interpolation: {
      escapeValue: false, // React already escapes by default
    },
    // Optional: for loading translations from files
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json", // Path to your translation files
    },
  });

export default i18n;
