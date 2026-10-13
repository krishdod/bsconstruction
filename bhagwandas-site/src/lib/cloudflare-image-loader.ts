"use client";

import type { ImageLoaderProps } from "next/image";

const localNames = new Set(["hero-bg", "project-1", "project-2", "about-1", "about-2", "structural-construction", "concrete-detail", "warm-interior", "drafting-plans"]);
const widths = [320, 640, 960, 1280, 1600];
export default function cloudflareImageLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith("https://cdn.sanity.io/images/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(Math.min(width, 1920)));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    return url.toString();
  }
  const name = src.split("/").pop()?.split(".")[0] ?? "";
  if (!localNames.has(name)) return src;
  const size = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1];
  return `/optimized/${name}-${size}.webp`;
}
