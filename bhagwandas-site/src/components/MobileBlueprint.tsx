"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";
import styles from "./MobileBlueprint.module.css";

export default function MobileBlueprint() {
  const studyRef = useRef<HTMLDivElement>(null);
  const { language } = useSiteSettings();
  const hindi = language === "hi";

  useEffect(() => {
    const study = studyRef.current;
    if (!study || typeof study.animate !== "function") return;
    const drawingViewport = window.matchMedia("(min-height: 560px)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let animations: Animation[] = [];
    const stop = () => { animations.forEach((animation) => animation.cancel()); animations = []; };
    const start = () => {
      stop();
      if (!drawingViewport.matches || !motion.matches || !document.documentElement.classList.contains("intro-complete")) return;
      study.querySelectorAll("[data-mobile-blueprint-line]").forEach((line, index) => {
        animations.push(line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1200, delay: index * 45, easing: "ease-in-out", fill: "backwards" }));
      });
      const parts = [
        { selector: "[data-mobile-blueprint-base]", y: 10, opacity: 0.2, delay: 0, duration: 800 },
        { selector: "[data-mobile-blueprint-frame]", y: -16, opacity: 0.25, delay: 250, duration: 1000 },
        { selector: "[data-mobile-blueprint-roof]", y: -24, opacity: 0.2, delay: 650, duration: 1000 },
        { selector: "[data-mobile-blueprint-caption]", y: 5, opacity: 0, delay: 850, duration: 600 },
      ];
      for (const part of parts) study.querySelectorAll(part.selector).forEach((element) => {
        animations.push(element.animate([{ transform: `translateY(${part.y}px)`, opacity: part.opacity }, { transform: "translateY(0)", opacity: 1 }], { duration: part.duration, delay: part.delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
      });
    };
    start();
    window.addEventListener("experience:intro-complete", start);
    drawingViewport.addEventListener("change", start);
    motion.addEventListener("change", start);
    return () => {
      stop();
      window.removeEventListener("experience:intro-complete", start);
      drawingViewport.removeEventListener("change", start);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div ref={studyRef} className={styles.study} data-mobile-blueprint aria-hidden="true" lang={language}>
      <div className={styles.heading} data-mobile-blueprint-caption><span>{siteConfig.brand.shortCode} / {hindi ? "वास्तु अध्ययन" : "Architectural study"}</span><span>01</span></div>
      <svg className={styles.drawing} viewBox="0 0 320 270" fill="none">
        <g className={styles.guides}>
          <circle cx="157" cy="143" r="116" strokeDasharray="2 7" />
          <path d="M157 14v258M24 143h267M22 79v163M17 79h10M17 242h10M60 263h188M60 258v10M248 258v10" />
          <path d="M14 28V14h14M286 14h14v14M14 242v14h14M286 256h14v-14" />
        </g>
        <g data-mobile-blueprint-base>
          <path className={styles.surface} d="m44 185 99-57 123 71-99 57-123-71Z" />
          <path data-mobile-blueprint-line pathLength={1} d="m44 185 99-57 123 71-99 57-123-71Zm0 0v8l123 71 99-57v-8M167 256v8" />
          <path data-mobile-blueprint-line pathLength={1} d="m62 183 83-48 103 59-83 48-103-59Z" />
        </g>
        <g data-mobile-blueprint-frame>
          <path data-mobile-blueprint-line pathLength={1} d="M62 183V79l83-48 103 59v104M165 138v104M145 31v104" />
          <path data-mobile-blueprint-line pathLength={1} d="m62 79 103 59 83-48M62 131l83-48 103 59-83 48-103-59Z" />
          <path data-mobile-blueprint-line pathLength={1} d="M96 99v104M131 119v104M193 122v104M220 106v104" />
        </g>
        <g data-mobile-blueprint-roof>
          <path className={styles.surface} d="m54 76 91-53 111 64-91 53L54 76Z" />
          <path data-mobile-blueprint-line pathLength={1} d="m54 76 91-53 111 64-91 53L54 76Zm0 0v6l111 64 91-53v-6M165 140v6" />
          <path data-mobile-blueprint-line pathLength={1} d="m107 75 38-22 43 25-38 22-43-25Z" />
        </g>
      </svg>
      <div className={styles.caption} data-mobile-blueprint-caption><span>{hindi ? "नींव से शुरुआत।" : "From the ground up."}</span><i /><span>{hindi ? "स्थापना" : "Est."} {siteConfig.brand.establishedYear}</span></div>
    </div>
  );
}
