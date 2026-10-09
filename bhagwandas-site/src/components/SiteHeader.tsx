"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "About us", href: "#about-us" },
  { label: "Contact", href: "#contact" },
];

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function SiteHeader() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 60, () => false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const animationsRef = useRef<Animation[]>([]);
  const closingRef = useRef(false);

  const stopAnimations = useCallback(() => {
    animationsRef.current.forEach((animation) => animation.cancel());
    animationsRef.current = [];
  }, []);

  const finishClosing = useCallback(() => {
    closingRef.current = false;
    stopAnimations();
    const dialog = dialogRef.current;
    dialog?.classList.remove("is-closing");
    if (dialog?.open) dialog.close();
    setMenuOpen(false);
  }, [stopAnimations]);

  const closeMenu = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;

    closingRef.current = true;
    stopAnimations();
    dialog.classList.add("is-closing");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) {
      finishClosing();
      return;
    }

    const curtain = dialog.animate(
      [
        { clipPath: "inset(0 0 0 0)", opacity: 1 },
        { clipPath: "inset(0 0 100% 0)", opacity: 0.5 },
      ],
      { duration: 250, easing: "cubic-bezier(0.55, 0, 1, 0.45)", fill: "forwards" },
    );
    animationsRef.current = [curtain];

    try {
      await curtain.finished;
    } catch {
      // Resizing, reduced motion, or unmounting can cancel the transition.
    }

    if (closingRef.current && dialog.open) finishClosing();
  }, [finishClosing, stopAnimations]);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    closingRef.current = false;
    stopAnimations();
    dialog.classList.remove("is-closing");
    dialog.showModal();
    setMenuOpen(true);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) return;

    const curtain = dialog.animate(
      [
        { clipPath: "inset(0 0 100% 0)", opacity: 0.5 },
        { clipPath: "inset(0 0 0 0)", opacity: 1 },
      ],
      { duration: 350, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" },
    );
    const links = Array.from(dialog.querySelectorAll<HTMLElement>(".mobile-nav-link"));
    animationsRef.current = [curtain, ...links.map((link, index) => link.animate(
      [
        { opacity: 0, transform: "translateY(28px)", filter: "blur(6px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
      ],
      { duration: 400, delay: 100 + index * 45, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" },
    ))];
  }, [stopAnimations]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1080px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleResize = () => {
      if (desktop.matches) finishClosing();
    };
    const handleMotionChange = () => {
      if (!reducedMotion.matches) return;
      if (closingRef.current) finishClosing();
      else stopAnimations();
    };
    desktop.addEventListener("change", handleResize);
    reducedMotion.addEventListener("change", handleMotionChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", handleResize);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [menuOpen, finishClosing, stopAnimations]);

  useEffect(() => () => {
    closingRef.current = false;
    stopAnimations();
  }, [stopAnimations]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner page-width">
          <a className="brand" href="#home" aria-label="Bhagwandas & Sons Construction — home">
            <Image src="/brand-logo.png" alt="" width={48} height={72} className="brand-mark" />
            <span>Bhagwandas &amp; Sons<small>Construction</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
          <button className="menu-button" type="button" aria-controls="site-menu" aria-expanded={menuOpen} aria-haspopup="dialog" onClick={openMenu}>Menu <span aria-hidden="true">☰</span></button>
        </div>
      </header>
      <dialog ref={dialogRef} id="site-menu" className="nav-dialog" aria-label="Site navigation" data-lenis-prevent onClose={finishClosing} onCancel={(event) => { event.preventDefault(); void closeMenu(); }}>
        <div className="dialog-top"><span>Bhagwandas &amp; Sons</span><button type="button" className="menu-button" onClick={() => { void closeMenu(); }} autoFocus>Close <span aria-hidden="true">×</span></button></div>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => <a className="mobile-nav-link" href={item.href} key={item.href} onClick={() => { void closeMenu(); }}><span aria-hidden="true">0{index + 1}</span>{item.label}<span aria-hidden="true">↗</span></a>)}
        </nav>
        <a className="dialog-email" href="mailto:krishdodiya0212@gmail.com">krishdodiya0212@gmail.com</a>
      </dialog>
    </>
  );
}
