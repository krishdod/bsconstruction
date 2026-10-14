"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { siteConfig } from "@/config/site.config";
import styles from "./MobileBlueprint.module.css";

export default function MobileBlueprint() {
  const studyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const study = studyRef.current;
    if (!study) return;
    const media = gsap.matchMedia(study);
    media.add({
      phone: "(max-width: 767px) and (min-height: 560px)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (!context.conditions?.phone || !context.conditions.motion) return;

      const assembly = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } })
        .fromTo("[data-mobile-blueprint-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, stagger: 0.045, ease: "power2.inOut" }, 0)
        .fromTo("[data-mobile-blueprint-base]", { y: 10, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.8 }, 0)
        .fromTo("[data-mobile-blueprint-frame]", { y: -16, opacity: 0.25 }, { y: 0, opacity: 1, duration: 1 }, 0.25)
        .fromTo("[data-mobile-blueprint-roof]", { y: -24, opacity: 0.2 }, { y: 0, opacity: 1, duration: 1 }, 0.65)
        .fromTo("[data-mobile-blueprint-caption]", { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.6 }, 0.85);

      const start = () => { assembly.play(); };
      if (document.documentElement.classList.contains("intro-complete")) start();
      else window.addEventListener("experience:intro-complete", start, { once: true });

      return () => window.removeEventListener("experience:intro-complete", start);
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={studyRef} className={styles.study} data-mobile-blueprint aria-hidden="true">
      <div className={styles.heading} data-mobile-blueprint-caption><span>{siteConfig.brand.shortCode} / Architectural study</span><span>01</span></div>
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
      <div className={styles.caption} data-mobile-blueprint-caption><span>From the ground up.</span><i /><span>Est. {siteConfig.brand.establishedYear}</span></div>
    </div>
  );
}
