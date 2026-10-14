"use client";

import Image from "next/image";
import { imageSource } from "@/lib/imagery";
import { useId, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { useSiteSettings } from "./SiteSettings";
import styles from "./ConstructionLens.module.css";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ConstructionLens() {
  const id = useId();
  const filterId = `construction-drawing-${id.replace(/:/g, "")}`;
  const rangeId = `${id}-range`;
  const descriptionId = `${id}-description`;
  const [drawing, setDrawing] = useState(50);
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const { language } = useSiteSettings();
  const hindi = language === "hi";

  const moveDivider = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setDrawing(Math.round(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100))));
  };

  return (
    <figure
      className={styles.lens}
      style={{ "--drawing-reveal": `${drawing}%` } as CSSProperties}
      data-reveal="image"
      data-ready={hydrated}
      lang={language}
    >
      <svg className={styles.filterDefinitions} aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.93  0 0 0 0 0.79  0 0 0 0 0.51  0.45 0.45 0.45 0 0"
            />
          </filter>
        </defs>
      </svg>

      <div
        className={styles.imageFrame}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          moveDivider(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) moveDivider(event);
        }}
        onPointerUp={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          moveDivider(event);
          event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
      >
        <Image
          className={styles.photograph}
          src={imageSource("/project-1.webp")} placeholder="blur"
          alt={hindi ? "निर्माणाधीन इमारत के चारों ओर लगी मचान" : "Scaffolding surrounding a building under construction"}
          fill
          draggable={false}
          sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1375px) 44vw, 604px"
        />
        <div className={styles.photographLabels} aria-hidden="true"><span className={`${styles.imageLabel} ${styles.siteLabel}`}>{hindi ? "निर्माण स्थल" : "On site"}</span></div>

        <div className={styles.drawing} aria-hidden="true">
          <Image
            className={styles.drawingImage}
            style={{ filter: `url(#${filterId})` }}
            src={imageSource("/project-1.webp")} placeholder="blur"
            alt=""
            fill
            draggable={false}
            sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1375px) 44vw, 604px"
          />
          <div className={styles.drawingGrid} />
          <span className={`${styles.imageLabel} ${styles.drawingLabel}`}>{hindi ? "रेखाचित्र शैली" : "Drawing treatment"}</span>
          <svg className={styles.draftingMarks} viewBox="0 0 400 400" fill="none" preserveAspectRatio="none">
            <path d="M26 76V26h50M324 26h50v50M26 324v50h50M324 374h50v-50" />
            <path d="M42 55h316M55 42v316M42 345h316M345 42v316" strokeDasharray="1 7" />
            <path d="M90 48v14M200 48v14M310 48v14M48 90h14M48 200h14M48 310h14" />
            <path d="M179 200h42M200 179v42" />
            <circle cx="200" cy="200" r="14" />
          </svg>
          <span className={styles.drawingNotation}>{hindi ? "विवरण" : "Detail"} / 01</span>
        </div>

        <div className={styles.divider} aria-hidden="true">
          <span className={styles.dividerHandle}>
            <svg viewBox="0 0 32 20" fill="none">
              <path d="m10 5-5 5 5 5M22 5l5 5-5 5M16 3v14" />
            </svg>
          </span>
        </div>
        <span className={styles.studyTag} aria-hidden="true">{hindi ? "निर्माण का अध्ययन" : "Construction study"}</span>
      </div>

      <figcaption className={styles.caption}>
        <div className={styles.controlHeading}>
          <label htmlFor={rangeId}>{hindi ? "निर्माण के अध्ययन को देखें" : "Explore the construction study"}</label>
          <span aria-hidden="true">{hindi ? (hydrated ? "तस्वीर या स्लाइडर खिसकाएँ ↔" : "तस्वीर / रेखाचित्र") : (hydrated ? "Drag the image or slider ↔" : "Photograph / drawing")}</span>
        </div>
        <input
          id={rangeId}
          className={styles.range}
          type="range"
          min="0"
          max="100"
          step="1"
          value={drawing}
          disabled={!hydrated}
          onChange={(event) => setDrawing(Number(event.currentTarget.value))}
          aria-label={hindi ? "दिखाई जाने वाली रेखाचित्र शैली की मात्रा" : "Amount of drawing treatment shown"}
          aria-valuetext={hindi ? `${drawing}% रेखाचित्र शैली, ${100 - drawing}% निर्माण स्थल की तस्वीर` : `${drawing}% drawing treatment, ${100 - drawing}% on-site photograph`}
          aria-describedby={descriptionId}
        />
        <div className={styles.rangeLabels} aria-hidden="true">
          <span>{hindi ? "निर्माण स्थल की तस्वीर" : "On-site photograph"}</span>
          <span>{hindi ? "रेखाचित्र शैली" : "Drawing treatment"}</span>
        </div>
        <p id={descriptionId} className={styles.description}>
          {hindi ? "एक तस्वीर। दो नज़रिए। रेखाचित्र उसी निर्माण स्थल की तस्वीर का कलात्मक रूप है।" : "One photograph. Two perspectives. The drawing is a stylized treatment of the same site photograph."}
        </p>
      </figcaption>
    </figure>
  );
}
