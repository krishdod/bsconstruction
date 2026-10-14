"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site.config";
import { brandFor } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceMotion() {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const brand = brandFor(language);
  const introRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const intro = introRef.current;
    const progress = progressRef.current;
    const cursor = cursorRef.current;
    const curtain = transitionRef.current;
    if (!intro || !progress || !cursor || !curtain) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let introFinished = false;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let introExit: gsap.core.Tween | undefined;
    let scrollFrame = 0;
    root.classList.add("experience-ready");

    const finishIntro = (immediate = false) => {
      if (introFinished) {
        if (immediate) {
          introExit?.kill();
          intro.style.display = "none";
        }
        return;
      }
      introFinished = true;
      clearTimeout(introTimer);
      root.classList.add("intro-complete");
      window.dispatchEvent(new Event("experience:intro-complete"));
      if (intro.contains(document.activeElement)) {
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }
      intro.inert = true;
      intro.setAttribute("aria-hidden", "true");
      intro.style.pointerEvents = "none";

      if (immediate || reducedMotion.matches) {
        intro.style.display = "none";
      } else {
        introExit = gsap.to(intro, {
          opacity: 0,
          duration: 0.35,
          ease: "power2.inOut",
          onComplete: () => { intro.style.display = "none"; },
        });
      }
    };

    skipRef.current = () => finishIntro();

    const introContext = gsap.context(() => {
      // Do not cover already-readable content when hydration arrives on a slow connection.
      if (reducedMotion.matches || window.matchMedia("(max-width: 767px), (pointer: coarse)").matches || performance.now() > 1800 || (window.location.hash && window.location.hash !== "#home")) {
        finishIntro(true);
        return;
      }

      intro.style.removeProperty("display");
      intro.style.removeProperty("pointer-events");
      intro.style.removeProperty("opacity");
      intro.inert = false;
      intro.removeAttribute("aria-hidden");
      gsap.timeline()
        .fromTo(".intro-mark", { opacity: 0, scale: 0.82, rotation: -8 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.85, ease: "power3.out" })
        .fromTo("[data-intro-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.035, ease: "power2.inOut" }, 0.1)
        .fromTo(".intro-wordmark", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }, 0.3)
        .fromTo(".intro-kicker, .intro-caption, .intro-skip", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.08 }, 0.45)
        .fromTo(".intro-rule-fill", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power2.inOut", transformOrigin: "left" }, 0.15);

      introTimer = setTimeout(() => finishIntro(), 1500);
    }, intro);

    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        introExit?.kill();
        intro.style.display = "none";
        finishIntro(true);
      }
    };
    reducedMotion.addEventListener("change", handleMotionPreference);
    const completeIntroForNavigation = () => finishIntro(true);
    window.addEventListener("experience:navigation-start", completeIntroForNavigation);

    const updateProgress = () => {
      scrollFrame = 0;
      const distance = root.scrollHeight - window.innerHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      progress.style.transform = `scaleX(${fraction})`;
    };
    const requestProgress = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", requestProgress, { passive: true });
    window.addEventListener("resize", requestProgress);
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(requestProgress);
    resizeObserver?.observe(document.body);

    const motion = gsap.matchMedia();
    motion.add({
      desktop: "(min-width: 900px) and (min-height: 720px) and (hover: hover) and (pointer: fine)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (!context.conditions?.motion) return;
      const desktop = Boolean(context.conditions.desktop);
      let curtainTimeline: gsap.core.Timeline | undefined;
      gsap.set(curtain, { yPercent: 100, y: 0 });
      const transitionSection = (event: Event) => {
        const detail = (event as CustomEvent<{ hash?: string; initial?: boolean }>).detail;
        if (!detail || detail.initial || detail.hash === "#main-content") return;
        curtainTimeline?.kill();
        gsap.set(curtain, { yPercent: 100, y: 0 });
        curtainTimeline = gsap.timeline({
          onComplete: () => { gsap.set(curtain, { yPercent: 100, y: 0 }); },
        })
          .to(curtain, { yPercent: 0, duration: desktop ? 0.28 : 0.18, ease: "power3.inOut" })
          .to(curtain, { yPercent: -100, duration: desktop ? 0.4 : 0.28, ease: "power3.inOut" }, ">+=0.05");
      };
      window.addEventListener("experience:navigation-start", transitionSection);

      const reveals = new Map<HTMLElement, gsap.core.Tween>();
      let revealObserver: IntersectionObserver | undefined;
      if (typeof IntersectionObserver !== "undefined") {
        revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            reveals.get(entry.target as HTMLElement)?.play();
            revealObserver?.unobserve(entry.target);
          });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
          if (element.parentElement?.closest("[data-reveal]")) return;
          const bounds = element.getBoundingClientRect();
          if (bounds.bottom <= 0 || element.contains(document.activeElement)) return;
          const kind = element.dataset.reveal;
          const tween = gsap.fromTo(element,
            { opacity: 0, y: desktop ? (kind === "card" ? 40 : 28) : 18, scale: desktop && kind === "image" ? 0.97 : 1 },
            {
              opacity: 1, y: 0, scale: 1,
              duration: desktop ? (kind === "image" ? 1 : 0.8) : 0.55,
              ease: "power3.out",
              paused: true,
            },
          );
          reveals.set(element, tween);
          revealObserver?.observe(element);
        });
      }

      if (desktop) {
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(element, { yPercent: -3, scale: 1.08 }, {
            yPercent: 3, scale: 1.08, ease: "none",
            scrollTrigger: { trigger: element.parentElement ?? element, start: "top bottom", end: "bottom top", scrub: 0.8 },
          });
        });
      }

      const revealFocusedContent = (event: FocusEvent) => {
        if (!(event.target instanceof HTMLElement)) return;
        let element = event.target.closest<HTMLElement>("[data-reveal]");
        while (element) {
          reveals.get(element)?.progress(1).pause();
          revealObserver?.unobserve(element);
          element = element.parentElement?.closest<HTMLElement>("[data-reveal]") ?? null;
        }
      };
      document.addEventListener("focusin", revealFocusedContent);

      let cursorFrame = 0;
      let pointerX = 0;
      let pointerY = 0;
      const updateCursor = () => {
        cursorFrame = 0;
        cursor.style.setProperty("--cursor-x", `${pointerX}px`);
        cursor.style.setProperty("--cursor-y", `${pointerY}px`);
        cursor.style.opacity = "1";
      };
      const moveCursor = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const target = event.target;
        cursor.dataset.interactive = String(target instanceof Element && Boolean(target.closest("a,button,[role=button],.project-card")));
        cursor.dataset.input = String(target instanceof Element && Boolean(target.closest("input,select,textarea")));
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!cursorFrame) cursorFrame = requestAnimationFrame(updateCursor);
      };
      const hideCursor = () => {
        cancelAnimationFrame(cursorFrame);
        cursorFrame = 0;
        cursor.style.opacity = "0";
      };
      if (desktop) {
        window.addEventListener("pointermove", moveCursor, { passive: true });
        document.addEventListener("pointerleave", hideCursor);
        window.addEventListener("blur", hideCursor);
      }

      return () => {
        window.removeEventListener("experience:navigation-start", transitionSection);
        curtainTimeline?.kill();
        gsap.set(curtain, { yPercent: 100, y: 0 });
        revealObserver?.disconnect();
        document.removeEventListener("focusin", revealFocusedContent);
        window.removeEventListener("pointermove", moveCursor);
        document.removeEventListener("pointerleave", hideCursor);
        window.removeEventListener("blur", hideCursor);
        hideCursor();
      };
    });

    return () => {
      clearTimeout(introTimer);
      cancelAnimationFrame(scrollFrame);
      skipRef.current = null;
      reducedMotion.removeEventListener("change", handleMotionPreference);
      window.removeEventListener("experience:navigation-start", completeIntroForNavigation);
      window.removeEventListener("scroll", requestProgress);
      window.removeEventListener("resize", requestProgress);
      resizeObserver?.disconnect();
      motion.revert();
      introExit?.kill();
      introContext.revert();
      root.classList.remove("experience-ready", "intro-complete");
    };
  }, []);

  return (
    <>
      <div ref={introRef} className="intro-screen" lang={language} aria-hidden="true" style={{ display: "none" }}>
        <div className="intro-grid" aria-hidden="true" />
        <div className="intro-scanline" aria-hidden="true" />
        <span className="intro-coordinate" aria-hidden="true">EST. {siteConfig.brand.establishedYear} / BUILT TO LAST</span>
        <div className="intro-content">
          <p className="intro-kicker">{hindi ? "कारीगरी · संरचना · सटीकता" : "Craft · Structure · Precision"}</p>
          <div className="intro-orbit" aria-hidden="true">
            <svg className="intro-mark" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="120" cy="120" r="108" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 8" />
              <path d="M16 120H224M120 16V224" stroke="currentColor" strokeOpacity="0.15" />
              <g stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M55 179V84L92 62V179" />
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M92 179V43L132 64V179" />
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M132 179V94L181 71V179" />
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M43 179H196M43 190H196" />
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M65 98H82M65 117H82M65 136H82M65 155H82" />
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M103 82H121M103 101H121M103 120H121M103 139H121M103 158H121" />
                <path data-intro-line pathLength={1} strokeDasharray="1" d="M144 111H168M144 130H168M144 149H168M144 168H168" />
              </g>
              <path d="M30 57V179M25 57H35M25 179H35M55 207H181M55 202V212M181 202V212" stroke="currentColor" strokeOpacity="0.4" />
              <text x="30" y="46" fill="currentColor" fontSize="7" letterSpacing="2" textAnchor="middle">{siteConfig.brand.shortCode}</text>
            </svg>
          </div>
          <div className="intro-wordmark"><span>{brand.name}</span><small>{brand.suffix}</small></div>
          <div className="intro-rule" aria-hidden="true"><span className="intro-rule-fill" /></div>
          <p className="intro-caption">{hindi ? `${siteConfig.brand.establishedYear} से उद्देश्यपूर्ण निर्माण।` : `Building with purpose since ${siteConfig.brand.establishedYear}.`}</p>
        </div>
        <button type="button" className="intro-skip" onClick={() => skipRef.current?.()}>{hindi ? "सीधे वेबसाइट पर जाएँ" : "Skip intro"} <span aria-hidden="true">↗</span></button>
      </div>
      <div ref={transitionRef} className="section-transition" aria-hidden="true" style={{ transform: "translateY(100%)", pointerEvents: "none" }}><span>+</span></div>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" style={{ transform: "scaleX(0)" }} />
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" style={{ opacity: 0 }} />
    </>
  );
}
