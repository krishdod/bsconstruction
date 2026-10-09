"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./SiteHeader.module.css";

const navigation = [
  { label: "Home", href: "#home", note: "The beginning" },
  { label: "Solutions", href: "#solutions", note: "What we do" },
  { label: "Process", href: "#process", note: "How we build" },
  { label: "Projects", href: "#projects", note: "Construction in focus" },
  { label: "About us", href: "#about-us", note: "The people behind it" },
  { label: "Contact", href: "#contact", note: "Your next chapter" },
];

export default function SiteHeader() {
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

  useEffect(() => {
    let frame = 0;
    let lastCollapsed = false;
    let lastSection = "#home";
    const sections = navigation.map((item) => document.querySelector<HTMLElement>(item.href));
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const threshold = Math.min(220, Math.max(120, window.innerHeight * 0.28));
      const nextCollapsed = y > threshold;
      if (nextCollapsed !== lastCollapsed) {
        lastCollapsed = nextCollapsed;
        focusOnCollapseRef.current = nextCollapsed && Boolean(expandedRef.current?.contains(document.activeElement));
        setCollapsed(nextCollapsed);
      }
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty("--nav-progress", String(distance > 0 ? Math.min(1, y / distance) : 0));
      let current = "#home";
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = navigation[index].href;
      });
      if (current !== lastSection) { lastSection = current; setActiveSection(current); }
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    const resizeObserver = new ResizeObserver(requestUpdate);
    resizeObserver.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const shouldFocus = collapsed && focusOnCollapseRef.current;
    focusOnCollapseRef.current = false;
    if (!shouldFocus) return;
    // A hidden-to-visible CSS transition can still be hidden in its first frame.
    let frame = 0;
    const moveFocus = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      if (getComputedStyle(trigger).visibility !== "visible") {
        frame = requestAnimationFrame(moveFocus);
        return;
      }
      trigger.focus({ preventScroll: true });
    };
    frame = requestAnimationFrame(moveFocus);
    return () => cancelAnimationFrame(frame);
  }, [collapsed]);

  const stopAnimations = useCallback(() => {
    animationsRef.current.forEach((animation) => animation.cancel());
    animationsRef.current = [];
  }, []);

  const finishClosing = useCallback(() => {
    closingRef.current = false;
    stopAnimations();
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setMenuOpen(false);
    const trigger = triggerRef.current;
    if (trigger && getComputedStyle(trigger).visibility === "visible" && trigger.getClientRects().length) {
      trigger.focus({ preventScroll: true });
    } else {
      brandRef.current?.focus({ preventScroll: true });
    }
  }, [stopAnimations]);

  const closeMenu = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;
    stopAnimations();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) { finishClosing(); return; }
    const curtain = dialog.animate(
      [{ clipPath: "circle(150vmax at calc(100% - 70px) 55px)" }, { clipPath: "circle(0px at calc(100% - 70px) 55px)" }],
      { duration: 380, easing: "cubic-bezier(0.7, 0, 0.3, 1)", fill: "forwards" },
    );
    animationsRef.current = [curtain];
    try { await curtain.finished; } catch { /* Preference changes and unmounts cancel the iris. */ }
    if (closingRef.current && dialog.open) finishClosing();
  }, [finishClosing, stopAnimations]);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    closingRef.current = false;
    stopAnimations();
    dialog.showModal();
    setMenuOpen(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) return;
    const curtain = dialog.animate(
      [{ clipPath: "circle(0px at calc(100% - 70px) 55px)" }, { clipPath: "circle(150vmax at calc(100% - 70px) 55px)" }],
      { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" },
    );
    const links = Array.from(dialog.querySelectorAll<HTMLElement>("[data-menu-link]"));
    animationsRef.current = [curtain, ...links.map((link, index) => link.animate(
      [{ opacity: 0, transform: "translateY(36px) rotate(2deg)" }, { opacity: 1, transform: "translateY(0) rotate(0deg)" }],
      { duration: 600, delay: 110 + index * 45, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" },
    ))];
  }, [stopAnimations]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => {
      if (!reducedMotion.matches) return;
      if (closingRef.current) finishClosing();
      else stopAnimations();
    };
    reducedMotion.addEventListener("change", handleMotionChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [menuOpen, finishClosing, stopAnimations]);

  useEffect(() => () => { closingRef.current = false; stopAnimations(); }, [stopAnimations]);

  return (
    <>
      <header ref={headerRef} className={styles.header} data-collapsed={collapsed}>
        <div ref={expandedRef} className={styles.expanded} inert={collapsed} aria-hidden={collapsed || undefined}>
          <a ref={brandRef} className={styles.brand} href="#home" aria-label="Bhagwandas & Sons Construction — home">
            <Image src="/brand-logo.png" alt="" width={40} height={60} className={styles.mark} />
            <span>Bhagwandas &amp; Sons<small>Construction</small></span>
          </a>
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navigation.map((item) => <a href={item.href} key={item.href} aria-current={activeSection === item.href ? "location" : undefined}>{item.label}</a>)}
          </nav>
        </div>
        <button ref={triggerRef} className={styles.trigger} type="button" aria-label="Open navigation menu" aria-controls="site-menu" aria-expanded={menuOpen} aria-haspopup="dialog" onClick={openMenu}>
          <span className={styles.triggerText}>Menu<span aria-hidden="true">Explore the site</span></span>
          <span className={styles.triggerIcon} aria-hidden="true">
            <svg viewBox="0 0 48 48"><circle className={styles.track} cx="24" cy="24" r="21" /><circle className={styles.progress} cx="24" cy="24" r="21" pathLength="100" /></svg>
            <i /><i />
          </span>
        </button>
        <div className={styles.surveyRail} aria-hidden="true">
          <span className={styles.railLabel}>B+S / Site index</span>
          <div className={styles.railTicks}><span /></div>
          <span className={styles.railSection}>0{navigation.findIndex((item) => item.href === activeSection) + 1}<span>{navigation.find((item) => item.href === activeSection)?.label}</span></span>
        </div>
      </header>
      <dialog ref={dialogRef} id="site-menu" className={styles.dialog} aria-label="Site navigation" data-lenis-prevent onClose={finishClosing} onCancel={(event) => { event.preventDefault(); void closeMenu(); }}>
        <div className={styles.dialogGrid} aria-hidden="true" />
        <div className={styles.dialogTop}>
          <span className={styles.wordmark}>B<span>+</span>S<span className={styles.wordmarkCaption}>Bhagwandas &amp; Sons<br />Construction</span></span>
          <button type="button" className={styles.close} onClick={() => { void closeMenu(); }} autoFocus>Close <span aria-hidden="true">×</span></button>
        </div>
        <div className={styles.dialogBody}>
          <aside className={styles.menuAside} aria-hidden="true">
            <span className={styles.asideLabel}>The site index</span>
            <svg viewBox="0 0 280 320" fill="none"><circle cx="140" cy="150" r="105" /><path d="M0 150h280M140 10v280M55 235V106l85-48 85 48v129H55Z" /><path d="m55 106 85 47 85-47M140 153v82M83 122v113M197 122v113M55 172h170M55 202h170" /><path d="M35 255h210M35 249v12M245 249v12M25 106v129M19 106h12M19 235h12" /><text x="140" y="285" textAnchor="middle">CRAFT / STRUCTURE / PRECISION</text></svg>
            <p>Every great building<br />begins with a clear vision.</p>
            <span className={styles.asideFoot}>Established 1997 <span>↗</span></span>
          </aside>
          <nav className={styles.menuNav} aria-label="Explore the site">
            {navigation.map((item, index) => <a data-menu-link href={item.href} key={item.href} aria-current={activeSection === item.href ? "location" : undefined} onClick={() => { void closeMenu(); }}>
              <span className={styles.linkNumber}>0{index + 1}</span><span className={styles.linkLabel}>{item.label}<small>{item.note}</small></span><span className={styles.linkArrow} aria-hidden="true">↗</span>
            </a>)}
          </nav>
        </div>
        <div className={styles.dialogBottom}><span>Have something in mind?</span><a href="mailto:krishdodiya0212@gmail.com">krishdodiya0212@gmail.com <span aria-hidden="true">↗</span></a><span>Built with purpose.</span></div>
      </dialog>
    </>
  );
}
