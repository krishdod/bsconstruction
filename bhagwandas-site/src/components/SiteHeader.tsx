"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./SiteHeader.module.css";
import { useSiteSettings } from "./SiteSettings";
import { siteNavigation } from "./site-copy";
import ThemeLanguageControls from "./ThemeLanguageControls";
import CommandPaletteLauncher from "./CommandPaletteLauncher";
import { siteConfig, brandFor } from "@/config/site.config";
import { CLOSE_OVERLAYS } from "./inquiry-events";

export default function SiteHeader() {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const brand = brandFor(language);
  const navigation = siteNavigation.map((item) => ({ href: item.href, label: hindi ? item.hi : item.en, note: hindi ? item.noteHi : item.noteEn }));
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const expandedRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const animationsRef = useRef<Animation[]>([]);
  const closingRef = useRef(false);
  const focusOnCollapseRef = useRef(false);
  const focusOnExpandRef = useRef(false);
  const closePromiseRef = useRef<Promise<void> | null>(null);
  const resolveCloseRef = useRef<(() => void) | null>(null);
  const restoreFocusRef = useRef(true);
  const navigationRequestRef = useRef(0);
  const irisOriginRef = useRef({ x: 0, y: 0 });
  const bodyLockRef = useRef<{
    bodyOverflow: string;
    bodyPaddingRight: string;
    rootOverflow: string;
    rootOverscroll: string;
  } | null>(null);

  useEffect(() => {
    let frame = 0;
    let lastCollapsed = false;
    let lastSection = "#home";
    const sections = siteNavigation.map((item) => document.querySelector<HTMLElement>(item.href));
    const update = () => {
      frame = 0;
      if (dialogRef.current?.open) return;
      const y = window.scrollY;
      const threshold = Math.min(220, Math.max(120, window.innerHeight * 0.28));
      const nextCollapsed = y > threshold;
      if (nextCollapsed !== lastCollapsed) {
        lastCollapsed = nextCollapsed;
        focusOnCollapseRef.current = nextCollapsed && Boolean(expandedRef.current?.contains(document.activeElement));
        focusOnExpandRef.current = !nextCollapsed && document.activeElement === triggerRef.current && window.matchMedia("(min-width: 1080px)").matches;
        setCollapsed(nextCollapsed);
      }
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty("--nav-progress", String(distance > 0 ? Math.min(1, y / distance) : 0));
      let current = "#home";
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = siteNavigation[index].href;
      });
      if (current !== lastSection) { lastSection = current; setActiveSection(current); }
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(requestUpdate);
    resizeObserver?.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const shouldFocus = collapsed ? focusOnCollapseRef.current : focusOnExpandRef.current;
    focusOnCollapseRef.current = false;
    focusOnExpandRef.current = false;
    if (!shouldFocus) return;
    // A hidden-to-visible CSS transition can still be hidden in its first frame.
    let frame = 0;
    const moveFocus = () => {
      const destination = collapsed ? triggerRef.current : brandRef.current;
      if (!destination) return;
      if (getComputedStyle(destination).visibility !== "visible") {
        frame = requestAnimationFrame(moveFocus);
        return;
      }
      destination.focus({ preventScroll: true });
    };
    frame = requestAnimationFrame(moveFocus);
    return () => cancelAnimationFrame(frame);
  }, [collapsed]);

  const stopAnimations = useCallback(() => {
    animationsRef.current.forEach((animation) => animation.cancel());
    animationsRef.current = [];
  }, []);

  const releaseBodyLock = useCallback(() => {
    const previous = bodyLockRef.current;
    if (!previous) return;
    bodyLockRef.current = null;
    document.body.style.overflow = previous.bodyOverflow;
    document.body.style.paddingRight = previous.bodyPaddingRight;
    document.documentElement.style.overflow = previous.rootOverflow;
    document.documentElement.style.overscrollBehavior = previous.rootOverscroll;
    window.dispatchEvent(new CustomEvent("experience:menu-change", { detail: { open: false } }));
  }, []);

  const lockBody = useCallback(() => {
    if (bodyLockRef.current) return;
    const root = document.documentElement;
    const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);
    bodyLockRef.current = {
      bodyOverflow: document.body.style.overflow,
      bodyPaddingRight: document.body.style.paddingRight,
      rootOverflow: root.style.overflow,
      rootOverscroll: root.style.overscrollBehavior,
    };
    if (scrollbarWidth) {
      document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`;
    }
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("experience:menu-change", { detail: { open: true } }));
  }, []);

  const finishClosing = useCallback(() => {
    const wasOpen = Boolean(dialogRef.current?.open || bodyLockRef.current || closePromiseRef.current);
    closingRef.current = false;
    stopAnimations();
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    dialog?.removeAttribute("data-closing");
    releaseBodyLock();
    setMenuOpen(false);
    if (wasOpen && restoreFocusRef.current) {
      const trigger = triggerRef.current;
      if (trigger && getComputedStyle(trigger).visibility === "visible" && trigger.getClientRects().length) {
        trigger.focus({ preventScroll: true });
      } else {
        brandRef.current?.focus({ preventScroll: true });
      }
    }
    restoreFocusRef.current = true;
    const resolve = resolveCloseRef.current;
    resolveCloseRef.current = null;
    closePromiseRef.current = null;
    resolve?.();
  }, [releaseBodyLock, stopAnimations]);

  const closeMenu = useCallback((options: { restoreFocus?: boolean } = {}): Promise<void> => {
    restoreFocusRef.current = options.restoreFocus !== false;
    if (closePromiseRef.current) return closePromiseRef.current;
    const dialog = dialogRef.current;
    if (!dialog?.open) { releaseBodyLock(); return Promise.resolve(); }
    closingRef.current = true;
    const promise = new Promise<void>((resolve) => { resolveCloseRef.current = resolve; });
    closePromiseRef.current = promise;
    const currentStyle = getComputedStyle(dialog);
    const initialOpacity = currentStyle.opacity;
    const initialClip = currentStyle.clipPath;
    stopAnimations();
    dialog.setAttribute("data-closing", "true");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) {
      finishClosing();
      return promise;
    }
    const lightweight = window.matchMedia("(pointer: coarse), (max-width: 767px), (max-height: 600px)").matches;
    const origin = irisOriginRef.current;
    const openCircle = `circle(${Math.ceil(Math.hypot(window.innerWidth, window.innerHeight))}px at ${origin.x}px ${origin.y}px)`;
    const closedCircle = `circle(0px at ${origin.x}px ${origin.y}px)`;
    const curtain = dialog.animate(
      lightweight
        ? [{ opacity: initialOpacity, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(8px)" }]
        : [{ clipPath: initialClip === "none" ? openCircle : initialClip }, { clipPath: closedCircle }],
      { duration: lightweight ? 150 : 340, easing: "cubic-bezier(0.7, 0, 0.3, 1)", fill: "forwards" },
    );
    animationsRef.current = [curtain];
    void curtain.finished.catch(() => { /* Preference changes or unmounts can cancel the transition. */ }).then(() => {
      if (closingRef.current) finishClosing();
    });
    return promise;
  }, [finishClosing, releaseBodyLock, stopAnimations]);

  const navigateFromMenu = useCallback(async (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    event.stopPropagation();
    const request = ++navigationRequestRef.current;
    await closeMenu({ restoreFocus: false });
    if (request !== navigationRequestRef.current) return;
    window.dispatchEvent(new CustomEvent("experience:navigate", { detail: { hash: href } }));
  }, [closeMenu]);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    closingRef.current = false;
    restoreFocusRef.current = true;
    stopAnimations();
    const bounds = triggerRef.current?.getBoundingClientRect();
    irisOriginRef.current = bounds ? { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 } : { x: window.innerWidth - 44, y: 44 };
    dialog.showModal();
    dialog.scrollTop = 0;
    lockBody();
    setMenuOpen(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) return;
    const lightweight = window.matchMedia("(pointer: coarse), (max-width: 767px), (max-height: 600px)").matches;
    const origin = irisOriginRef.current;
    const curtain = dialog.animate(
      lightweight
        ? [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }]
        : [{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }, { clipPath: `circle(${Math.ceil(Math.hypot(window.innerWidth, window.innerHeight))}px at ${origin.x}px ${origin.y}px)` }],
      { duration: lightweight ? 220 : 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" },
    );
    animationsRef.current = [curtain];
    if (lightweight) return;
    const links = Array.from(dialog.querySelectorAll<HTMLElement>("[data-menu-link]"));
    animationsRef.current.push(...links.map((link, index) => link.animate(
      [{ opacity: 0, transform: "translateY(36px) rotate(2deg)" }, { opacity: 1, transform: "translateY(0) rotate(0deg)" }],
      { duration: 600, delay: 110 + index * 45, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" },
    )));
  }, [lockBody, stopAnimations]);

  useEffect(() => {
    if (!menuOpen) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => {
      if (!reducedMotion.matches) return;
      if (closingRef.current) finishClosing();
      else stopAnimations();
    };
    const handleResize = () => {
      if (closingRef.current) finishClosing();
      else stopAnimations();
    };
    reducedMotion.addEventListener("change", handleMotionChange);
    window.addEventListener("resize", handleResize);
    return () => {
      reducedMotion.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen, finishClosing, stopAnimations]);

  useEffect(() => {
    let current = true;
    const openPalette = async () => {
      const request = ++navigationRequestRef.current;
      await closeMenu({ restoreFocus: false });
      if (current && request === navigationRequestRef.current) window.dispatchEvent(new Event("experience:palette-ready"));
    };
    window.addEventListener("experience:palette-request", openPalette);
    return () => { current = false; window.removeEventListener("experience:palette-request", openPalette); };
  }, [closeMenu]);

  useEffect(() => {
    const closeForOverlay = () => {
      navigationRequestRef.current += 1;
      if (!dialogRef.current?.open) return;
      restoreFocusRef.current = false;
      finishClosing();
    };
    window.addEventListener(CLOSE_OVERLAYS, closeForOverlay);
    return () => window.removeEventListener(CLOSE_OVERLAYS, closeForOverlay);
  }, [finishClosing]);

  useEffect(() => {
    const closeForNavigation = () => {
      if (!dialogRef.current?.open) return;
      // History navigation can arrive independently of a link inside the menu.
      navigationRequestRef.current += 1;
      void closeMenu({ restoreFocus: false });
    };
    window.addEventListener("experience:navigation-start", closeForNavigation);
    return () => window.removeEventListener("experience:navigation-start", closeForNavigation);
  }, [closeMenu]);

  useEffect(() => () => {
    navigationRequestRef.current += 1;
    closingRef.current = false;
    stopAnimations();
    releaseBodyLock();
    resolveCloseRef.current?.();
    resolveCloseRef.current = null;
    closePromiseRef.current = null;
  }, [releaseBodyLock, stopAnimations]);

  return (
    <>
      <header ref={headerRef} className={styles.header} lang={language} data-collapsed={collapsed}>
        <div ref={expandedRef} className={styles.expanded} inert={collapsed} aria-hidden={collapsed || undefined}>
          <a ref={brandRef} className={styles.brand} href="#home" lang={language} aria-label={`${brand.fullName} ${hindi ? "मुख्य पृष्ठ" : "home"}`}>
            <Image src={siteConfig.brand.logoPath} alt="" width={52} height={78} className={styles.mark} loading="eager" unoptimized />
            <span>{brand.name}{" "}<small>{brand.suffix}</small></span>
          </a>
          <nav className={styles.desktopNav} aria-label={hindi ? "मुख्य नेविगेशन" : "Main navigation"}>
            {navigation.map((item) => <a href={item.href} key={item.href} aria-current={activeSection === item.href ? "location" : undefined}>{item.label}</a>)}
          </nav>
          <ThemeLanguageControls className={styles.desktopSettings} />
        </div>
        <button ref={triggerRef} className={styles.trigger} type="button" aria-label={hindi ? "नेविगेशन मेन्यू खोलें" : "Open navigation menu"} aria-controls="site-menu" aria-expanded={menuOpen} aria-haspopup="dialog" onClick={openMenu}>
          <span className={styles.triggerText}>{hindi ? "मेन्यू" : "Menu"}<span aria-hidden="true">{hindi ? "वेबसाइट देखें" : "Explore the site"}</span></span>
          <span className={styles.triggerIcon} aria-hidden="true">
            <svg viewBox="0 0 48 48"><circle className={styles.track} cx="24" cy="24" r="21" /><circle className={styles.progress} cx="24" cy="24" r="21" pathLength="100" /></svg>
            <i /><i />
          </span>
        </button>
        <div className={styles.surveyRail} aria-hidden="true">
          <span className={styles.railLabel}>{siteConfig.brand.shortCode} / {hindi ? "पृष्ठ सूची" : "Site index"}</span>
          <div className={styles.railTicks}><span /></div>
          <span className={styles.railSection}>0{navigation.findIndex((item) => item.href === activeSection) + 1}<span>{navigation.find((item) => item.href === activeSection)?.label}</span></span>
        </div>
      </header>
      <dialog ref={dialogRef} id="site-menu" className={styles.dialog} lang={language} aria-label={hindi ? "वेबसाइट नेविगेशन" : "Site navigation"} data-lenis-prevent onClose={(event) => { if (!event.currentTarget.open) finishClosing(); }} onCancel={(event) => { event.preventDefault(); navigationRequestRef.current += 1; void closeMenu(); }}>
        <div className={styles.dialogGrid} aria-hidden="true" />
        <div className={styles.dialogTop}>
          <span className={styles.wordmark}>{siteConfig.brand.shortCode}<span className={styles.wordmarkCaption}>{brand.name}<br />{brand.suffix}</span></span>
          <button type="button" className={styles.close} onClick={() => { navigationRequestRef.current += 1; void closeMenu(); }} autoFocus>
            <span className={styles.closeLabel}>{hindi ? "बंद करें" : "Close"}</span>
            <span className={styles.closeIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m7 7 10 10M17 7 7 17" /></svg></span>
          </button>
        </div>
        <div className={styles.dialogBody}>
          <aside className={styles.menuAside} aria-hidden="true" lang={language}>
            <span className={styles.asideLabel}>{hindi ? "वेबसाइट की रूपरेखा" : "The site index"}</span>
            <svg viewBox="0 0 280 320" fill="none"><circle cx="140" cy="150" r="105" /><path d="M0 150h280M140 10v280M55 235V106l85-48 85 48v129H55Z" /><path d="m55 106 85 47 85-47M140 153v82M83 122v113M197 122v113M55 172h170M55 202h170" /><path d="M35 255h210M35 249v12M245 249v12M25 106v129M19 106h12M19 235h12" /><text x="140" y="285" textAnchor="middle">CRAFT / STRUCTURE / PRECISION</text></svg>
            <p>{hindi ? <>हर अच्छे निर्माण की शुरुआत<br />एक स्पष्ट विचार से होती है।</> : <>Every great building<br />begins with a clear vision.</>}</p>
            <span className={styles.asideFoot}>{hindi ? "स्थापना" : "Established"} {brand.establishedYear} <span>↗</span></span>
          </aside>
          <nav className={styles.menuNav} aria-label={hindi ? "वेबसाइट देखें" : "Explore the site"}>
            {navigation.map((item, index) => <a data-menu-link href={item.href} key={item.href} aria-current={activeSection === item.href ? "location" : undefined} onClick={(event) => { void navigateFromMenu(event, item.href); }}>
              <span className={styles.linkNumber}>0{index + 1}</span><span className={styles.linkLabel}>{item.label}<small>{item.note}</small></span><span className={styles.linkArrow} aria-hidden="true">↗</span>
            </a>)}
          </nav>
        </div>
        <div className={styles.menuSettings}><ThemeLanguageControls /></div>
        <div className={styles.dialogBottom}><span>{hindi ? "कोई योजना है?" : "Have something in mind?"}</span><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email} <span aria-hidden="true">↗</span></a><span>{hindi ? "हर निर्माण का एक उद्देश्य।" : "Built with purpose."}</span></div>
      </dialog>
      <CommandPaletteLauncher />
    </>
  );
}
