"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type SiteTheme = "dark" | "light";
export type SiteLanguage = "en" | "hi";
const settingsEvent = "site:settings-change";

function getSnapshot() {
  const { theme, language } = document.documentElement.dataset;
  return `${theme === "light" ? "light" : "dark"}:${language === "hi" ? "hi" : "en"}`;
}

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== "bs-site-theme" && event.key !== "bs-site-language") return;
    try {
      const theme = localStorage.getItem("bs-site-theme");
      const language = localStorage.getItem("bs-site-language");
      document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
      document.documentElement.dataset.language = language === "hi" ? "hi" : "en";
      document.documentElement.lang = language === "hi" ? "hi" : "en";
      document.documentElement.style.colorScheme = theme === "light" ? "light" : "dark";
    } catch { /* Preferences still work when browser storage is unavailable. */ }
    callback();
  };
  window.addEventListener(settingsEvent, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(settingsEvent, callback);
    window.removeEventListener("storage", onStorage);
  };
}

type Settings = {
  theme: SiteTheme;
  language: SiteLanguage;
  setTheme: (theme: SiteTheme) => void;
  setLanguage: (language: SiteLanguage) => void;
};

const SettingsContext = createContext<Settings | null>(null);

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => "dark:en");
  const [themeValue, languageValue] = snapshot.split(":");
  const theme = themeValue as SiteTheme;
  const language = languageValue as SiteLanguage;
  const setTheme = useCallback((nextTheme: SiteTheme) => {
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    try { localStorage.setItem("bs-site-theme", nextTheme); } catch { /* Storage is optional. */ }
    window.dispatchEvent(new Event(settingsEvent));
  }, []);
  const setLanguage = useCallback((nextLanguage: SiteLanguage) => {
    document.documentElement.dataset.language = nextLanguage;
    document.documentElement.lang = nextLanguage;
    try { localStorage.setItem("bs-site-language", nextLanguage); } catch { /* Storage is optional. */ }
    window.dispatchEvent(new Event(settingsEvent));
    // Text reflow can alter the coordinates used by section navigation.
    requestAnimationFrame(() => window.dispatchEvent(new Event("experience:refresh")));
  }, []);
  const value = useMemo(() => ({ theme, language, setTheme, setLanguage }), [theme, language, setTheme, setLanguage]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSiteSettings() {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error("Site settings need SiteSettingsProvider.");
  return settings;
}
