"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import ptBR from "@/locales/pt-BR.json";
import enUS from "@/locales/en-US.json";
import esES from "@/locales/es-ES.json";

type Language = "pt-BR" | "en-US" | "es-ES";

type Translations = typeof ptBR;

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const translations: Record<Language, Translations> = {
  "pt-BR": ptBR,
  "en-US": enUS,
  "es-ES": esES as Translations,
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// Função para obter idioma inicial de forma síncrona
function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "pt-BR";
  const saved = localStorage.getItem("language") as Language;
  return saved === "pt-BR" || saved === "en-US" || saved === "es-ES" ? saved : "pt-BR";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt-BR");
  const [mounted, setMounted] = useState(false);

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = getInitialLanguage();
    setLanguageState(savedLanguage);
    setMounted(true);
  }, []);

  // Save language to localStorage when it changes
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const value: I18nContextType = {
    language,
    setLanguage,
    t: translations[language],
  };

  // Prevenir hydration mismatch - renderiza com valores padrão até montar
  if (!mounted) {
    return (
      <I18nContext.Provider value={{ ...value, t: translations["pt-BR"] }}>
        {children}
      </I18nContext.Provider>
    );
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
