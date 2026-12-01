"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type AppLanguage = "id" | "en";

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: (idText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  t: (idText) => idText,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>("id");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("geospatialx_lang");
      if (saved === "en" || saved === "id") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (nextLang: AppLanguage) => {
    setLangState(nextLang);
    try {
      localStorage.setItem("geospatialx_lang", nextLang);
      document.documentElement.lang = nextLang;
    } catch {
      // ignore storage errors
    }
  };

  const t = (idText: string, enText: string) => (lang === "en" ? enText : idText);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
