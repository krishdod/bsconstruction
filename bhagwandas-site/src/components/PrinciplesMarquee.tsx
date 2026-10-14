"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";
import styles from "./PrinciplesMarquee.module.css";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
const principles = {
  en: ["Built on trust", "Driven by precision", "Shaping tomorrow"],
  hi: ["विश्वास की नींव", "सटीकता से आगे", "कल को आकार दें"],
};

export default function PrinciplesMarquee() {
  const [paused, setPaused] = useState(false);
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const trackId = useId();
  const { language } = useSiteSettings();
  const hindi = language === "hi";

  return (
    <div className={styles.strip} data-ready={hydrated} role="region" aria-label={hindi ? "हमारे सिद्धांत" : "Our principles"} lang={language}>
      <p className={styles.srOnly}>{hindi ? "विश्वास की नींव। सटीकता से आगे। कल को आकार दें।" : "Built on trust. Driven by precision. Shaping tomorrow."}</p>
      <div className={styles.viewport}>
        <div
          id={trackId}
          className={styles.track}
          style={{ animationPlayState: paused ? "paused" : "running" }}
          aria-hidden="true"
        >
          {[0, 1].map((copy) => (
            <div className={`${styles.copyGroup}${copy === 1 ? ` ${styles.duplicate}` : ""}`} key={copy}>
              {principles[language].map((principle, index) => (
                <div className={styles.item} key={principle}>
                  <span className={styles.phrase}><small>0{index + 1}</small>{principle}</span>
                  <svg className={styles.separator} viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M16 3v26M3 16h26M8 8l16 16M8 24 24 8" />
                    <circle cx="16" cy="16" r="6" />
                  </svg>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {hydrated && (
        <div className={styles.controls}>
          <span className={styles.controlLabel} aria-hidden="true">{siteConfig.brand.shortCode} / {hindi ? "सिद्धांत" : "Principles"}</span>
          <button
            className={styles.toggle}
            type="button"
            aria-controls={trackId}
            aria-label={hindi ? (paused ? "चलता हुआ पाठ शुरू करें" : "चलता हुआ पाठ रोकें") : (paused ? "Play moving text" : "Pause moving text")}
            onClick={() => setPaused((value) => !value)}
          >
            <svg viewBox="0 0 14 14" aria-hidden="true">
              {paused ? <path d="m3 2 9 5-9 5V2Z" /> : <path d="M3 2h3v10H3V2Zm5 0h3v10H8V2Z" />}
            </svg>
            {hindi ? (paused ? "चलाएँ" : "रोकें") : (paused ? "Play" : "Pause")}
          </button>
        </div>
      )}
    </div>
  );
}
