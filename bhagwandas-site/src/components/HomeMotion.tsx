"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ExperienceMotion = dynamic(() => import("./ExperienceMotion"), { ssr: false });
const CinematicScroll = dynamic(() => import("./CinematicScroll"), { ssr: false });

export default function HomeMotion() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    let frame = 0;
    const activate = () => { setActive(true); };
    if (!desktop.matches) {
      // The first phone paint never waits for an animation library or intro screen.
      root.classList.add("intro-complete");
      window.dispatchEvent(new Event("experience:intro-complete"));
    }
    if (desktop.matches || (location.hash && location.hash !== "#home")) frame = requestAnimationFrame(activate);
    const onDesktop = () => { if (desktop.matches) activate(); };
    window.addEventListener("scroll", activate, { passive: true, once: true });
    window.addEventListener("pointerdown", activate, { passive: true, once: true });
    window.addEventListener("keydown", activate, { once: true });
    window.addEventListener("experience:navigation-start", activate, { once: true });
    desktop.addEventListener("change", onDesktop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", activate);
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("keydown", activate);
      window.removeEventListener("experience:navigation-start", activate);
      desktop.removeEventListener("change", onDesktop);
      root.classList.remove("intro-complete");
    };
  }, []);
  return active ? <><ExperienceMotion /><CinematicScroll /></> : null;
}
