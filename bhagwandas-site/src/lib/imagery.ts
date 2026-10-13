import hero from "../../public/hero-bg.webp";
import scaffold from "../../public/project-1.webp";
import reinforcement from "../../public/project-2.webp";
import planning from "../../public/about-1.webp";
import team from "../../public/about-2.webp";
import structural from "../../public/imagery/structural-construction.webp";
import concrete from "../../public/imagery/concrete-detail.webp";
import interior from "../../public/imagery/warm-interior.webp";
import drafting from "../../public/imagery/drafting-plans.webp";
import type { StaticImageData } from "next/image";

const images: Record<string, StaticImageData> = {
  "/hero-bg.webp": hero, "/project-1.webp": scaffold, "/project-2.webp": reinforcement,
  "/about-1.webp": planning, "/about-2.webp": team,
  "/imagery/structural-construction.webp": structural,
  "/imagery/concrete-detail.webp": concrete, "/imagery/warm-interior.webp": interior,
  "/imagery/drafting-plans.webp": drafting,
};

export function imageSource(path: string) { return images[path] ?? path; }
export function imageBlur(path: string) { return images[path]?.blurDataURL ?? structural.blurDataURL; }
