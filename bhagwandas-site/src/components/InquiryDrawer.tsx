"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useSiteSettings } from "./SiteSettings";
import { CLOSE_OVERLAYS, INQUIRY_REQUEST } from "./inquiry-events";
import { projectTypes, type ProjectType } from "@/lib/contactTypes";
import { siteConfig, brandFor } from "@/config/site.config";
import styles from "./InquiryDrawer.module.css";

function LoadingForm() {
  const { language } = useSiteSettings();
  return <p role="status" className="form-help">{language === "hi" ? "प्रोजेक्ट फ़ॉर्म खुल रहा है…" : "Opening your project form…"}</p>;
}
const ContactForm = dynamic(() => import("./ContactForm"), { loading: LoadingForm });

export default function InquiryDrawer({ children }: { children: ReactNode }) {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const brand = brandFor(language);
  const [service, setService] = useState<ProjectType>("General construction");
  const [serviceRequestId, setServiceRequestId] = useState(0);
  const [formRequested, setFormRequested] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const lock = useRef<{ root: string; body: string; padding: string; overscroll: string } | null>(null);
  const transition = useRef<Animation | null>(null);
  const closing = useRef(false);
  const restoreFocus = useRef(true);
  const openFrame = useRef(0);
  const requestSequence = useRef(0);

  const release = useCallback(() => {
    const previous = lock.current;
    if (!previous) return;
    lock.current = null;
    document.documentElement.style.overflow = previous.root;
    document.documentElement.style.overscrollBehavior = previous.overscroll;
    document.body.style.overflow = previous.body;
    document.body.style.paddingRight = previous.padding;
    window.dispatchEvent(new CustomEvent("experience:menu-change", { detail: { open: false } }));
  }, []);

  const finishClose = useCallback(() => {
    closing.current = false;
    transition.current?.cancel();
    transition.current = null;
    if (dialogRef.current?.open) dialogRef.current.close();
    release();
    const target = previousFocus.current;
    previousFocus.current = null;
    const visible = (element: HTMLElement | null) => element?.isConnected && element.getClientRects().length && getComputedStyle(element).visibility === "visible";
    const trigger = document.querySelector<HTMLElement>('header button[aria-controls="site-menu"]');
    const brand = document.querySelector<HTMLElement>('header a[href="#home"]');
    if (restoreFocus.current) (visible(target) ? target : visible(trigger) ? trigger : brand)?.focus({ preventScroll: true });
    restoreFocus.current = true;
  }, [release]);

  const close = useCallback((focus = true, immediate = false) => {
    requestSequence.current += 1;
    cancelAnimationFrame(openFrame.current);
    restoreFocus.current = focus;
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !dialog.animate) { finishClose(); return; }
    if (closing.current) return;
    closing.current = true;
    transition.current?.cancel();
    const animation = dialog.animate([{ transform: "translateX(0)", opacity: 1 }, { transform: "translateX(100%)", opacity: 0.8 }], { duration: 180, easing: "ease-in", fill: "forwards" });
    transition.current = animation;
    void animation.finished.then(() => { if (transition.current === animation) finishClose(); }, () => {});
  }, [finishClose]);

  useEffect(() => {
    const open = (event: Event) => {
      setFormRequested(true);
      const detail = (event as CustomEvent<{ service?: ProjectType }>).detail;
      if (detail?.service && projectTypes.includes(detail.service)) { setService(detail.service); setServiceRequestId((value) => value + 1); }
      if (dialogRef.current?.open) {
        if (closing.current) { transition.current?.cancel(); transition.current = null; closing.current = false; }
        closeRef.current?.focus({ preventScroll: true });
        return;
      }
      const request = ++requestSequence.current;
      cancelAnimationFrame(openFrame.current);
      openFrame.current = 0;
      // Owners release their own modal locks before this drawer takes the page.
      window.dispatchEvent(new Event(CLOSE_OVERLAYS));
      window.dispatchEvent(new CustomEvent("experience:navigation-start", { detail: { hash: "#contact", initial: true } }));
      openFrame.current = requestAnimationFrame(() => {
        openFrame.current = 0;
        const dialog = dialogRef.current;
        if (!dialog || request !== requestSequence.current) return;
        previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const root = document.documentElement;
        const scrollbar = Math.max(0, window.innerWidth - root.clientWidth);
        lock.current = { root: root.style.overflow, body: document.body.style.overflow, padding: document.body.style.paddingRight, overscroll: root.style.overscrollBehavior };
        if (scrollbar) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar}px`;
        root.style.overflow = "hidden";
        root.style.overscrollBehavior = "none";
        document.body.style.overflow = "hidden";
        window.dispatchEvent(new CustomEvent("experience:menu-change", { detail: { open: true } }));
        dialog.showModal();
        dialog.querySelector(`.${styles.body}`)?.scrollTo({ top: 0, behavior: "instant" });
        closeRef.current?.focus({ preventScroll: true });
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && dialog.animate) {
          transition.current?.cancel();
          transition.current = dialog.animate([{ transform: "translateX(100%)", opacity: 0.8 }, { transform: "translateX(0)", opacity: 1 }], { duration: 340, easing: "cubic-bezier(.16,1,.3,1)" });
        }
      });
    };
    const yieldOverlay = () => {
      if (dialogRef.current?.open) close(false, true);
      else if (openFrame.current) { requestSequence.current += 1; cancelAnimationFrame(openFrame.current); openFrame.current = 0; }
    };
    window.addEventListener(INQUIRY_REQUEST, open);
    window.addEventListener(CLOSE_OVERLAYS, yieldOverlay);
    window.addEventListener("experience:palette-request", yieldOverlay);
    window.addEventListener("experience:navigation-start", yieldOverlay);
    return () => {
      window.removeEventListener(INQUIRY_REQUEST, open);
      window.removeEventListener(CLOSE_OVERLAYS, yieldOverlay);
      window.removeEventListener("experience:palette-request", yieldOverlay);
      window.removeEventListener("experience:navigation-start", yieldOverlay);
      cancelAnimationFrame(openFrame.current);
      transition.current?.cancel();
      release();
    };
  }, [close, release]);

  return <>{children}<dialog id="project-inquiry" ref={dialogRef} className={styles.drawer} lang={language} aria-labelledby="inquiry-title" aria-describedby="inquiry-description" data-lenis-prevent onCancel={(event) => { event.preventDefault(); close(); }} onClose={() => { if (!dialogRef.current?.open) finishClose(); }} onClick={(event) => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
  }}>
    <div className={styles.panel}>
      <header className={styles.top}>
        <span className={styles.kicker}>{siteConfig.brand.shortCode} <i /> {hindi ? "प्रोजेक्ट की रूपरेखा" : "Project scoper"}</span>
        <button ref={closeRef} className={styles.close} type="button" onClick={() => close()} aria-label={hindi ? "पूछताछ बंद करें" : "Close project enquiry"}><span>{hindi ? "बंद करें" : "Close"}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg></button>
      </header>
      <div className={styles.body}>
        <p className={styles.brand}>{brand.fullName}</p>
        <h2 id="inquiry-title">{hindi ? <>आपका अगला<br /><em>निर्माण।</em></> : <>Your next<br /><em>build starts here.</em></>}</h2>
        <p id="inquiry-description" className={styles.description}>{hindi ? "अपनी ज़रूरत और प्रोजेक्ट का आकार बताएं। हम अगले कदम पर बात कर सकते हैं।" : "A few details help us understand the work, the scale and what matters to you."}</p>
        <div className={styles.rule} aria-hidden="true"><span>01 / {hindi ? "आपकी योजना" : "Your brief"}</span><span>02 / {hindi ? "अगला कदम" : "Our conversation"}</span></div>
        {formRequested && <ContactForm initialService={service} serviceRequestId={serviceRequestId} />}
      </div>
    </div>
  </dialog></>;
}
