"use client";

import Image from "next/image";
import { imageSource } from "@/lib/imagery";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSiteSettings } from "./SiteSettings";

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
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const allowVideo = useSyncExternalStore(subscribeToVideoPreference, shouldLoadVideo, () => false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);

  const attachVideo = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    setIsPlaying(false);
  }, []);

  const playVideo = useCallback((video: HTMLVideoElement) => {
    void video.play().catch(() => {
      if (videoRef.current === video) {
        setIsPlaying(!video.paused && !video.ended && !video.error);
      }
    });
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused && !video.ended) {
      pausedByUser.current = true;
      video.pause();
    } else {
      pausedByUser.current = false;
      // Keep this call in the click handler for browsers requiring a user gesture.
      playVideo(video);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updatePlayback = (visible: boolean) => {
      if (visible && !pausedByUser.current && !document.hidden) {
        playVideo(video);
      } else {
        video.pause();
      }
    };
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback(visible);
    });
    const handleVisibility = () => updatePlayback(visible);
    observer.observe(video);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      video.pause();
    };
  }, [allowVideo, playVideo]);

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <div className="hero-camera">
          <Image src={imageSource("/hero-bg.webp")} placeholder="blur" alt="" fill sizes="100vw" preload className="hero-poster" />
          {allowVideo && (
            <video
              ref={attachVideo}
              className="hero-video"
              muted
              loop
              playsInline
              preload="none"
              poster="/hero-bg.webp"
              aria-hidden="true"
              onPlay={(event) => {
                if (pausedByUser.current || document.hidden) {
                  event.currentTarget.pause();
                  return;
                }
                setIsPlaying(true);
              }}
              onPause={() => setIsPlaying(false)}
              onError={() => setIsPlaying(false)}
            >
              <source src="/hero-video.mp4" type="video/mp4" onError={() => setIsPlaying(false)} />
            </video>
          )}
        </div>
      </div>
      {allowVideo && (
        <button className="video-toggle" type="button" onClick={togglePlayback}><span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span> {hindi ? (isPlaying ? "वीडियो रोकें" : "वीडियो चलाएँ") : (isPlaying ? "Pause video" : "Play video")}</button>
      )}
    </>
  );
}
