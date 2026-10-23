"use client";

import { Command } from "cmdk";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSiteSettings } from "./SiteSettings";
import { siteNavigation } from "./site-copy";
import styles from "./CommandPalette.module.css";
import { siteConfig } from "@/config/site.config";
import { CLOSE_OVERLAYS, requestInquiry } from "./inquiry-events";

export default function CommandPalette({ requestId = 0 }: { requestId?: number }) {
  const { theme, language, setTheme, setLanguage } = useSiteSettings();
  const hindi = language === "hi";
  const [search, setSearch] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const restoreFocusRef = useRef(true);
  const bodyLockRef = useRef<{ root: string; body: string; padding: string } | null>(null);
  const focusFrameRef = useRef(0);

  const releaseLock = useCallback(() => {
    const previous = bodyLockRef.current;
    if (!previous) return;
    bodyLockRef.current = null;
    document.documentElement.style.overflow = previous.root;
    document.body.style.overflow = previous.body;
    document.body.style.paddingRight = previous.padding;
    window.dispatchEvent(new CustomEvent("experience:menu-change", { detail: { open: false } }));
  }, []);

  const finishClose = useCallback(() => {
    if (dialogRef.current?.open) return;
    releaseLock();
    const previousFocus = previousFocusRef.current;
    previousFocusRef.current = null;
    if (restoreFocusRef.current && previousFocus) {
      const isVisible = (element: HTMLElement) => element.isConnected && element.getClientRects().length > 0 && getComputedStyle(element).visibility === "visible";
      const fallback = document.querySelector<HTMLElement>('header button[aria-controls="site-menu"]');
      const brand = document.querySelector<HTMLElement>("header a");
      const destination = isVisible(previousFocus) ? previousFocus : fallback && isVisible(fallback) ? fallback : brand;
      destination?.focus({ preventScroll: true });
    }
    restoreFocusRef.current = true;
  }, [releaseLock]);

  const closePalette = useCallback((restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus;
    cancelAnimationFrame(focusFrameRef.current);
    dialogRef.current?.close();
    finishClose();
  }, [finishClose]);

  const openPalette = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    restoreFocusRef.current = true;
    setSearch("");
    const root = document.documentElement;
    const width = Math.max(0, window.innerWidth - root.clientWidth);
    bodyLockRef.current = { root: root.style.overflow, body: document.body.style.overflow, padding: document.body.style.paddingRight };
    if (width) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + width}px`;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("experience:menu-change", { detail: { open: true } }));
    dialog.showModal();
    window.dispatchEvent(new Event("experience:palette-opened"));
    focusFrameRef.current = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    const closeForOverlay = () => closePalette(false);
    const closeForShortcut = () => closePalette();
    window.addEventListener(CLOSE_OVERLAYS, closeForOverlay);
    window.addEventListener("experience:palette-close", closeForShortcut);
    // Browser history can navigate without selecting a palette item.
    window.addEventListener("experience:navigation-start", closeForOverlay);
    return () => {
      window.removeEventListener("experience:navigation-start", closeForOverlay);
      window.removeEventListener("experience:palette-close", closeForShortcut);
      window.removeEventListener(CLOSE_OVERLAYS, closeForOverlay);
      cancelAnimationFrame(focusFrameRef.current);
      releaseLock();
    };
  }, [closePalette, releaseLock]);

  useEffect(() => { if (requestId) openPalette(); }, [requestId, openPalette]);

  const navigate = (hash: string) => {
    closePalette(false);
    window.dispatchEvent(new CustomEvent("experience:navigate", { detail: { hash } }));
  };

  return (
    <dialog id="site-command-palette" ref={dialogRef} className={styles.dialog} aria-label={hindi ? "खोज और त्वरित विकल्प" : "Search and quick actions"} lang={language} data-lenis-prevent onClose={finishClose} onCancel={(event) => { event.preventDefault(); closePalette(); }} onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePalette();
    }}>
      <Command className={styles.command} label={hindi ? "वेबसाइट में खोजें" : "Search the website"} loop>
        <div className={styles.top}>
          <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>
          <Command.Input ref={inputRef} value={search} onValueChange={setSearch} placeholder={hindi ? "पृष्ठ या विकल्प खोजें…" : "Find a page or action…"} aria-label={hindi ? "पृष्ठ या विकल्प खोजें" : "Find a page or action"} autoComplete="off" autoCorrect="off" spellCheck={false} />
          <button className={styles.close} type="button" onClick={() => closePalette()} aria-label={hindi ? "खोज बंद करें" : "Close search"}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg></button>
        </div>
        <Command.List className={styles.list}>
          <Command.Empty className={styles.empty}>{hindi ? "कोई परिणाम नहीं मिला।" : "No results found."}</Command.Empty>
          <Command.Group heading={hindi ? "पृष्ठ" : "Explore"}>
            {siteNavigation.map((item, index) => <Command.Item key={item.href} value={`${item.en} ${item.hi}`} keywords={[item.noteEn, item.noteHi]} onSelect={() => navigate(item.href)}><span className={styles.number}>0{index + 1}</span><span>{hindi ? item.hi : item.en}</span><span className={styles.arrow} aria-hidden="true">↗</span></Command.Item>)}
          </Command.Group>
          <Command.Group heading={hindi ? "त्वरित विकल्प" : "Quick actions"}>
            <Command.Item value="Project enquiry quote scope पूछताछ प्रोजेक्ट" onSelect={() => { closePalette(false); requestInquiry(); }}><span className={styles.preferenceIcon} aria-hidden="true">↗</span><span>{hindi ? "प्रोजेक्ट पर बात करें" : "Discuss your project"}</span></Command.Item>
            <Command.Item value="Download company profile PDF brochure कंपनी प्रोफाइल" onSelect={() => {
              closePalette();
              const link = document.createElement("a"); link.href = siteConfig.contact.brochurePdfUrl; link.download = "company-profile.pdf"; document.body.appendChild(link); link.click(); link.remove();
            }}><span className={styles.preferenceIcon} aria-hidden="true">↓</span><span>{hindi ? "कंपनी प्रोफाइल PDF डाउनलोड करें" : "Download Company Profile (PDF)"}{siteConfig.contact.brochureIsSample && <small className={styles.sample}>{hindi ? "नमूना" : "Sample"}</small>}</span></Command.Item>
          </Command.Group>
          <Command.Group heading={hindi ? "वेबसाइट की सेटिंग" : "Preferences"}>
            <Command.Item value="Light theme हल्का रूप" onSelect={() => { setTheme("light"); closePalette(); }}><span className={styles.preferenceIcon} aria-hidden="true">◐</span><span>{hindi ? "हल्का रूप" : "Light theme"}</span>{theme === "light" && <span className={styles.current}>{hindi ? "चुना हुआ" : "Current"}</span>}</Command.Item>
            <Command.Item value="Dark theme गहरा रूप" onSelect={() => { setTheme("dark"); closePalette(); }}><span className={styles.preferenceIcon} aria-hidden="true">◑</span><span>{hindi ? "गहरा रूप" : "Dark theme"}</span>{theme === "dark" && <span className={styles.current}>{hindi ? "चुना हुआ" : "Current"}</span>}</Command.Item>
            <Command.Item value="English language अंग्रेज़ी भाषा" onSelect={() => { setLanguage("en"); closePalette(); }}><span className={styles.preferenceIcon} aria-hidden="true">En</span><span lang="en">English</span>{language === "en" && <span className={styles.current}>{hindi ? "चुना हुआ" : "Current"}</span>}</Command.Item>
            <Command.Item value="Hindi language हिन्दी हिंदी भाषा" onSelect={() => { setLanguage("hi"); closePalette(); }}><span className={styles.preferenceIcon} aria-hidden="true">अ</span><span lang="hi">हिन्दी</span>{language === "hi" && <span className={styles.current}>{hindi ? "चुना हुआ" : "Current"}</span>}</Command.Item>
          </Command.Group>
        </Command.List>
        <div className={styles.footer}><span>{hindi ? "↑ ↓ चुनें · Enter खोलें" : "↑ ↓ to choose · Enter to open"}</span><kbd>Esc</kbd></div>
      </Command>
    </dialog>
  );
}
