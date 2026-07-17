"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Language, translations } from "@/app/lib/i18n";

export type Theme = "midnight" | "emerald" | "indigo" | "light";

type ThemeLangContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.PT;
};

const ThemeLangContext = createContext<ThemeLangContextType | undefined>(
  undefined
);

export const ThemeLangProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [theme, setThemeState] = useState<Theme>("midnight");
  const [lang, setLangState] = useState<Language>("PT");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("portfolio-theme") as Theme;
    const savedLang = localStorage.getItem("portfolio-lang") as Language;

    if (
      savedTheme &&
      ["midnight", "emerald", "indigo", "light"].includes(savedTheme)
    ) {
      setThemeState(savedTheme);
      applyThemeClass(savedTheme);
    } else {
      applyThemeClass("midnight");
    }

    if (savedLang && ["PT", "EN"].includes(savedLang)) {
      setLangState(savedLang);
    }
  }, []);

  const applyThemeClass = (newTheme: Theme) => {
    const root = document.documentElement;
    root.classList.remove(
      "theme-midnight",
      "theme-emerald",
      "theme-indigo",
      "theme-light"
    );
    root.classList.add(`theme-${newTheme}`);
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    applyThemeClass(newTheme);
  };

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("portfolio-lang", newLang);
  };

  const t = translations[lang] || translations.PT;

  return (
    <ThemeLangContext.Provider value={{ theme, setTheme, lang, setLang, t }}>
      <div className={mounted ? "" : "invisible"}>{children}</div>
    </ThemeLangContext.Provider>
  );
};

export const useThemeLang = () => {
  const context = useContext(ThemeLangContext);
  if (!context) {
    throw new Error("useThemeLang must be used within a ThemeLangProvider");
  }
  return context;
};
