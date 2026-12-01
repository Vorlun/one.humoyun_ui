"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { sound } from "@/ui/lib/sound";

export type Language = "en" | "uz" | "ru";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === "vorlun_portfolio_lang") {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem("vorlun_portfolio_lang") as Language | null;
    if (saved === "en" || saved === "uz" || saved === "ru") {
      return saved;
    }
  } catch {
    // Fallback
  }
  return "en";
}

function getServerSnapshot(): Language {
  return "en";
}

function notify() {
  listeners.forEach((listener) => listener());
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = (lang: Language) => {
    if (lang === language) return;
    try {
      localStorage.setItem("vorlun_portfolio_lang", lang);
      document.documentElement.lang = lang;
    } catch {
      // LocalStorage access fallback
    }
    notify();
    sound.playClick();
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export default LanguageProvider;
