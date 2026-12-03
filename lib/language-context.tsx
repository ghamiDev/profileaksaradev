"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Language, TranslationContent, translations } from "./translations";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationContent;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

function isValidLang(value: string | null): value is Language {
  return value === "id" || value === "en" || value === "ja";
}

function detectLanguage(): Language {
  if (typeof window === "undefined") return "id";

  // 1. User manual preference in localStorage
  const stored = localStorage.getItem("aksara-lang");
  if (isValidLang(stored)) return stored;

  // 2. Geo IP cookie from middleware/proxy
  const countryCookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("aksara-country="));
  if (countryCookie) {
    const country = countryCookie.split("=")[1]?.toUpperCase();
    if (country === "JP") return "ja";
    if (country === "ID") return "id";
    if (country) return "en";
  }

  // 3. Browser language fallback
  const navLang = navigator.language?.toLowerCase() || "";
  if (navLang.startsWith("ja")) return "ja";
  if (navLang.startsWith("en")) return "en";

  return "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("id");

  useEffect(() => {
    const detected = detectLanguage();
    setLangState(detected);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("aksara-lang", newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
