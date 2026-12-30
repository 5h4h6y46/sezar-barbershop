"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { Language } from "@/app/content/types";

export type { Language };

type LanguageContextValue = {
  language: Language;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Language is determined by the URL: Farsi lives at the root routes and
 * English / Arabic live under `/en/...` and `/ar/...`. Each root layout passes
 * its own language, so the server HTML and the client always agree — which is
 * what lets search engines index every language separately.
 */
export function LanguageProvider({
  children,
  initialLanguage = "fa",
}: {
  children: ReactNode;
  initialLanguage?: Language;
}) {
  return (
    <LanguageContext.Provider value={{ language: initialLanguage }}>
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
