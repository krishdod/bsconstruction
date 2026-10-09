"use client";

import { useEffect, type PropsWithChildren } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: PropsWithChildren) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const updateScrolling = () => {
      lenis?.destroy();
      lenis = null;

      if (!reducedMotion.matches) {
        lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          duration: 0.9,
          smoothWheel: true,
        });
      }
    };

    updateScrolling();
    reducedMotion.addEventListener("change", updateScrolling);

    return () => {
      reducedMotion.removeEventListener("change", updateScrolling);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
