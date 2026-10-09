"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const media = gsap.matchMedia();
    let disposed = false;
    let refreshFrame = 0;
    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    };

    media.add({
      desktop: "(min-width: 900px) and (min-height: 720px)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (!context.conditions?.motion) return;
      const desktop = context.conditions.desktop;
      if (desktop) root.classList.add("cinematic-desktop");

      const hero = document.querySelector<HTMLElement>(".hero-sequence");
      if (hero) {
        const camera = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: desktop ? "bottom bottom" : "bottom top",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        camera.to(".hero-camera", { scale: 1.16, yPercent: -5, duration: 1 }, 0);
        if (desktop) {
          camera.to(".hero-media", { clipPath: "inset(5% 4% 7% 4% round 6px)", duration: 1 }, 0)
            .to(".hero-content", { y: -55, duration: 1 }, 0)
            .to(".hero-signature", { rotation: 14, opacity: 0.25, duration: 1 }, 0)
            .to(".hero-grid", { opacity: 0.2, duration: 1 }, 0);
        }
      }

      const vision = document.querySelector<HTMLElement>(".vision-section");
      if (vision) {
        gsap.fromTo(".vision-fill", { clipPath: "inset(0 100% 0 0)" }, {
          clipPath: "inset(0 0% 0 0)", ease: "none",
          scrollTrigger: { trigger: vision, start: "top 75%", end: "center 45%", scrub: 0.5, invalidateOnRefresh: true },
        });
        gsap.fromTo(".vision-orbit", { y: 65 }, {
          y: -65, ease: "none",
          scrollTrigger: { trigger: vision, start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>("[data-project-scene]");
      cards.forEach((card, index) => {
        const marker = card.previousElementSibling;
        const image = card.querySelector("img");
        const caption = card.querySelector("figcaption");
        if (!marker || !image || !caption) return;
        gsap.fromTo(image, { scale: 1.15, yPercent: -4 }, {
          scale: 1, yPercent: 0, ease: "none",
          scrollTrigger: { trigger: marker, start: "top bottom", end: "top 15%", scrub: 0.65 },
        });
        gsap.fromTo(caption, { y: 32 }, {
          y: 0, ease: "none",
          scrollTrigger: { trigger: marker, start: "top bottom", end: "top 25%", scrub: 0.5 },
        });
        if (desktop && index < cards.length - 1) {
          const nextMarker = cards[index + 1].previousElementSibling;
          gsap.to(card.querySelector(".project-surface"), {
            scale: 0.94, y: -12, opacity: 0.55, ease: "none",
            scrollTrigger: { trigger: nextMarker, start: "top 85%", end: "top 140px", scrub: 0.5, invalidateOnRefresh: true },
          });
        }
      });

      refresh();
      return () => {
        root.classList.remove("cinematic-desktop");
        refresh();
      };
    });

    void document.fonts.ready.then(() => { if (!disposed) refresh(); });
    window.addEventListener("experience:intro-complete", refresh);
    return () => {
      disposed = true;
      window.removeEventListener("experience:intro-complete", refresh);
      media.revert();
      cancelAnimationFrame(refreshFrame);
      root.classList.remove("cinematic-desktop");
    };
  }, []);

  return null;
}
