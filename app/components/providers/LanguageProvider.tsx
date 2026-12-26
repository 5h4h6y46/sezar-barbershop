"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Language } from "@/app/content/types";

export type { Language };

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const languageStorageKey = "sezar-language";
const languageChangeEvent = "sezar-language-change";
let currentLanguage: Language = "fa";

function isLanguage(value: string | null): value is Language {
  return value === "fa" || value === "en" || value === "ar";
}

function getLanguageSnapshot(): Language {
  try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey);
    if (isLanguage(savedLanguage)) {
      currentLanguage = savedLanguage;
    }
  } catch (error) {
    console.error("Unable to read the saved language preference.", error);
  }

  return currentLanguage;
}

function getServerLanguageSnapshot(): Language {
  return "fa";
}

function subscribeToLanguageChanges(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(languageChangeEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(languageChangeEvent, onChange);
  };
}

function setLanguage(language: Language) {
  currentLanguage = language;

  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch (error) {
    console.error("Unable to save the language preference.", error);
  }

  window.dispatchEvent(new Event(languageChangeEvent));
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguageChanges,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "en" ? "ltr" : "rtl";
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }

  return context;
}
