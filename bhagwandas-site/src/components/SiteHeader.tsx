"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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

  function closeMenu() {
    dialogRef.current?.close();
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1080px)");
    const handleResize = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", handleResize);
    };
  }, [menuOpen]);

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
          <button className="menu-button" type="button" aria-controls="site-menu" aria-expanded={menuOpen} aria-haspopup="dialog" onClick={() => { dialogRef.current?.showModal(); setMenuOpen(true); }}>Menu <span aria-hidden="true">☰</span></button>
        </div>
      </header>
      <dialog ref={dialogRef} id="site-menu" className="nav-dialog" aria-label="Site navigation" data-lenis-prevent onClose={() => setMenuOpen(false)}>
        <div className="dialog-top"><span>Bhagwandas &amp; Sons</span><button type="button" className="menu-button" onClick={closeMenu} autoFocus>Close <span aria-hidden="true">×</span></button></div>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => <a href={item.href} key={item.href} onClick={closeMenu}><span aria-hidden="true">0{index + 1}</span>{item.label}<span aria-hidden="true">↗</span></a>)}
        </nav>
        <a className="dialog-email" href="mailto:krishdodiya0212@gmail.com">krishdodiya0212@gmail.com</a>
      </dialog>
    </>
  );
}
