"use client";

import { useSiteSettings } from "./SiteSettings";
import styles from "./ThemeLanguageControls.module.css";

export function requestCommandPalette() {
  window.dispatchEvent(new Event("experience:palette-request"));
}

export default function ThemeLanguageControls({ className = "" }: { className?: string }) {
  const { theme, language, setTheme, setLanguage } = useSiteSettings();
  const hindi = language === "hi";
  const themeLabel = theme === "dark" ? (hindi ? "हल्का रूप चुनें" : "Switch to light theme") : (hindi ? "गहरा रूप चुनें" : "Switch to dark theme");
  return (
    <div className={`${styles.controls} ${className}`} role="group" aria-label={hindi ? "वेबसाइट की सेटिंग" : "Website preferences"}>
      <button className={styles.iconButton} type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={themeLabel} title={themeLabel}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {theme === "dark" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></> : <path d="M20.9 13.2A9 9 0 0 1 10.8 3.1a9 9 0 1 0 10.1 10.1Z" />}
        </svg>
      </button>
      <button className={styles.languageButton} type="button" onClick={() => setLanguage(hindi ? "en" : "hi")} aria-label={hindi ? "Switch header and hero to English" : "हेडर और मुख्य भाग हिंदी में देखें"} title={hindi ? "Switch to English" : "हिंदी में देखें"}>
        <span lang="en" data-active={!hindi}>EN</span><span className={styles.divider} aria-hidden="true" /><span lang="hi" data-active={hindi}>हिन्दी</span>
      </button>
      <button className={styles.iconButton} data-command-trigger type="button" onClick={requestCommandPalette} aria-label={hindi ? "खोज और त्वरित विकल्प खोलें" : "Open search and quick actions"} aria-keyshortcuts="Control+K Meta+K" title={hindi ? "खोज (Ctrl / ⌘ K)" : "Search (Ctrl / ⌘ K)"}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>
      </button>
    </div>
  );
}
