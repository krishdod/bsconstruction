"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const videoPreference = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribeToVideoPreference(callback: () => void) {
  const media = window.matchMedia(videoPreference);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function shouldLoadVideo() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia(videoPreference).matches && !connection?.saveData;
}

export default function HeroVideo() {
  const allowVideo = useSyncExternalStore(subscribeToVideoPreference, shouldLoadVideo, () => false);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updatePlayback = (visible: boolean) => {
      if (visible && !paused && !document.hidden) {
        void video.play().catch(() => { /* Keep the poster if autoplay is unavailable. */ });
      } else {
        video.pause();
      }
    };
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback(visible);
    });
    const handleVisibility = () => updatePlayback(visible);
    observer.observe(video);
    document.addEventListener("visibilitychange", handleVisibility);
    updatePlayback(visible);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      video.pause();
    };
  }, [allowVideo, paused]);

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <div className="hero-camera">
        <Image src="/hero-bg.webp" alt="" fill sizes="100vw" priority className="hero-poster" />
        {allowVideo && (
          <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline preload="none" poster="/hero-bg.webp" aria-hidden="true">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}
        </div>
      </div>
      {allowVideo && (
          <button className="video-toggle" type="button" aria-label={paused ? "Play background video" : "Pause background video"} onClick={() => setPaused(!paused)}><span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Play video" : "Pause video"}</button>
      )}
    </>
  );
}
