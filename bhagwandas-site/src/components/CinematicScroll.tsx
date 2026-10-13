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
        if (disposed) return;
        ScrollTrigger.refresh();
        window.dispatchEvent(new Event("experience:layout-ready"));
      });
    };

    media.add({
      desktop: "(min-width: 900px) and (min-height: 720px) and (hover: hover) and (pointer: fine)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (!context.conditions?.motion) return;
      const desktop = context.conditions.desktop;
      if (!desktop) {
        // Keep the camera and drawing details alive in the normal document flow.
        const hero = document.querySelector<HTMLElement>(".hero-sequence");
        const camera = hero?.querySelector<HTMLElement>(".hero-camera");
        if (hero) {
          const year = hero.querySelector("h1 em");
          const grid = hero.querySelector(".hero-grid");
          const scene = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
          if (camera) {
            scene.fromTo(camera, { scale: 1.015, yPercent: 0 }, { scale: 1.05, yPercent: -1.2, duration: 1 }, 0);
          }
          if (year) {
            scene.fromTo(year, { color: "rgba(236,198,129,0)" }, { color: "rgba(236,198,129,0.9)", duration: 0.65 }, 0);
          }
          if (grid) {
            scene.fromTo(grid, { opacity: 1 }, { opacity: 0.35, duration: 1 }, 0);
          }
        }

        document.querySelectorAll<HTMLElement>("[data-project-scene]").forEach((card) => {
          const image = card.querySelector("img");
          const caption = card.querySelector("figcaption");
          const surface = card.querySelector(".project-surface");
          const rule = card.querySelector(".project-caption-line");
          const number = card.querySelector(".project-frame-number");
          if (!image || !caption || !surface) return;

          // CSS hover transitions must not delay each frame of the scroll camera.
          gsap.set(image, { transition: "none" });
          gsap.fromTo(image, { scale: 1.05, yPercent: -1.5 }, {
            scale: 1.05,
            yPercent: 1.5,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          // Deep links keep already-passed scenes fully open and readable.
          if (card.getBoundingClientRect().bottom <= 0) return;
          const entrance = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          })
            .fromTo(surface,
              { scale: 0.975, clipPath: "inset(4% 3% 4% 3% round 4px)" },
              { scale: 1, clipPath: "inset(0% 0% 0% 0% round 4px)", duration: 0.95 },
              0,
            )
            .fromTo(caption, { y: 10, opacity: 0.85 }, { y: 0, opacity: 1, duration: 0.75 }, 0.12);
          if (number) {
            entrance.fromTo(number, { y: 8, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.7 }, 0.16);
          }
          if (rule) {
            entrance.fromTo(rule, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.9, ease: "expo.out" }, 0.3);
          }
        });
        refresh();
        return () => { refresh(); };
      }
      root.classList.add("cinematic-desktop");

      const hero = document.querySelector<HTMLElement>(".hero-sequence");
      if (hero) {
        const camera = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        camera.to(".hero-camera", { scale: 1.16, yPercent: -5, duration: 1 }, 0);
        camera.to(".hero-media", { clipPath: "inset(5% 4% 7% 4% round 6px)", duration: 1 }, 0)
          .to(".hero-content", { y: -55, duration: 1 }, 0)
          .to(".hero-signature", { rotation: 14, opacity: 0.25, duration: 1 }, 0)
          .to(".hero-grid", { opacity: 0.2, duration: 1 }, 0);
      }

      const cards = gsap.utils.toArray<HTMLElement>("[data-project-scene]");
      cards.forEach((card, index) => {
        const marker = card.previousElementSibling;
        const image = card.querySelector("img");
        const caption = card.querySelector("figcaption");
        if (!marker || !image || !caption) return;
        gsap.set(image, { transition: "none" });
        gsap.fromTo(image, { scale: 1.15, yPercent: -4 }, {
          scale: 1, yPercent: 0, ease: "none",
          scrollTrigger: { trigger: marker, start: "top bottom", end: "top 15%", scrub: 0.65 },
        });
        gsap.fromTo(caption, { y: 32 }, {
          y: 0, ease: "none",
          scrollTrigger: { trigger: marker, start: "top bottom", end: "top 25%", scrub: 0.5 },
        });
        if (index < cards.length - 1) {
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

    refresh();
    void document.fonts.ready.then(() => { if (!disposed) refresh(); });
    window.addEventListener("experience:intro-complete", refresh);
    window.addEventListener("experience:refresh", refresh);
    return () => {
      disposed = true;
      window.removeEventListener("experience:intro-complete", refresh);
      window.removeEventListener("experience:refresh", refresh);
      media.revert();
      cancelAnimationFrame(refreshFrame);
      root.classList.remove("cinematic-desktop");
    };
  }, []);

  return null;
}
