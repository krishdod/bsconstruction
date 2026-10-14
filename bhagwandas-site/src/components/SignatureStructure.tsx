"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site.config";
import InquiryLink from "./InquiryLink";
import styles from "./SignatureStructure.module.css";

gsap.registerPlugin(ScrollTrigger);

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const layers = [
  { name: "Foundation", description: "The base that connects a building to the ground." },
  { name: "Structure", description: "A framework that gives a space its shape." },
  { name: "Detail", description: "The edges, openings and finishes that bring it together." },
];

export default function SignatureStructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const signatureId = useId();
  const drawingId = `${signatureId}-drawing`;
  const descriptionId = `${signatureId}-description`;
  const selectedLayer = activeLayer === null ? null : layers[activeLayer];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = gsap.matchMedia(section);
    motion.add({
      desktop: "(min-width: 1100px) and (min-height: 700px) and (hover: hover) and (pointer: fine)",
      animate: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (!context.conditions?.animate) return;
      const desktop = context.conditions.desktop;
      const drawing = section.querySelector<HTMLElement>("[data-signature-drawing]");
      const assembly = gsap.timeline({
        defaults: { ease: desktop ? "power2.out" : "none" },
        scrollTrigger: desktop ? {
          trigger: section,
          start: "top 85%",
          end: "center 40%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        } : {
          trigger: drawing ?? section,
          start: "top 85%",
          end: "bottom 55%",
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });

      assembly
        .fromTo("[data-signature-part='foundation']", { y: desktop ? 65 : 40, opacity: 0.3 }, { y: 0, opacity: 1, duration: desktop ? 1 : 0.65 }, 0)
        .fromTo("[data-signature-part='frame']", { y: desktop ? -85 : -60, x: desktop ? -25 : -20, opacity: 0.2 }, { y: 0, x: 0, opacity: 1, duration: desktop ? 1.2 : 0.8 }, desktop ? 0.12 : 0.32)
        .fromTo("[data-signature-part='floor-one']", { y: desktop ? 20 : 25, x: desktop ? -110 : -90, opacity: 0.15 }, { y: 0, x: 0, opacity: 1, duration: desktop ? 1.1 : 0.7 }, desktop ? 0.22 : 0.62)
        .fromTo("[data-signature-part='floor-two']", { y: desktop ? -45 : -32, x: desktop ? 100 : 85, opacity: 0.15 }, { y: 0, x: 0, opacity: 1, duration: desktop ? 1.1 : 0.7 }, desktop ? 0.36 : 0.88)
        .fromTo("[data-signature-part='roof']", { y: desktop ? -155 : -72, opacity: 0.2 }, { y: 0, opacity: 1, duration: desktop ? 1.2 : 0.75 }, desktop ? 0.5 : 1.12)
        .fromTo("[data-signature-part='detail']", { y: desktop ? -30 : -28, opacity: 0.15 }, { y: 0, opacity: 1, duration: desktop ? 0.8 : 0.5 }, desktop ? 0.8 : 1.48)
        .fromTo("[data-signature-orbit]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: desktop ? 1.8 : 1.98, ease: "none" }, 0);

      if (!desktop) {
        section.querySelectorAll<HTMLElement>("[data-signature-stage]").forEach((stage, index) => {
          assembly.fromTo(stage, { scaleX: 0 }, { scaleX: 1, duration: 0.66, ease: "none", transformOrigin: "left" }, index * 0.66);
        });
      }
    });

    return () => motion.revert();
  }, []);

  const dimLayer = (index: number) => activeLayer !== null && activeLayer !== index;

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="vision-title" data-ready={hydrated}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true">✳</span> Always looking ahead</p>
          <h2 id="vision-title" className={styles.title}><span>Go beyond</span><span>the expected.</span></h2>
          <p className={styles.statement}>Every part matters.<br />From the ground up.</p>
          <InquiryLink className={styles.cta}>Let&apos;s get started <span aria-hidden="true">↗</span></InquiryLink>
        </div>

        <figure className={styles.drawing} id={drawingId} data-signature-drawing>
          <div className={styles.drawingHeading}><span>{siteConfig.brand.shortCode} / Architectural study</span><span>Form. Framework. Finish.</span></div>
          <div className={styles.assemblyGuide} aria-hidden="true">
            {["Foundation", "Framework", "Finish"].map((stage, index) => (
              <div className={styles.assemblyStage} key={stage}><span>0{index + 1} / {stage}</span><i><b data-signature-stage /></i></div>
            ))}
          </div>
          <svg className={styles.svg} viewBox="0 0 660 680" role="img" aria-labelledby={`${signatureId}-title ${signatureId}-svg-description`}>
            <title id={`${signatureId}-title`}>The parts of a building, considered together</title>
            <desc id={`${signatureId}-svg-description`}>An isometric architectural illustration of a foundation, structural frame, floor plates and finishing details.</desc>

            <g className={styles.guides} aria-hidden="true">
              <circle cx="330" cy="335" r="270" />
              <circle cx="330" cy="335" r="244" strokeDasharray="2 9" />
              <path d="M330 42v28M330 600v28M38 335h28M595 335h28M124 129l20 20M516 521l20 20M124 541l20-20M516 149l20-20" />
              <path d="m66 438 264 152 264-152M85 241 330 100 575 241M330 70v520" strokeDasharray="3 7" />
              <text x="330" y="33" textAnchor="middle">0°</text>
              <text x="639" y="338" textAnchor="middle">90°</text>
              <text x="330" y="649" textAnchor="middle">180°</text>
              <text x="19" y="338" textAnchor="middle">270°</text>
            </g>

            <circle className={styles.orbit} data-signature-orbit cx="330" cy="335" r="270" pathLength={1} strokeDasharray="1" strokeDashoffset="0" transform="rotate(-90 330 335)" aria-hidden="true" />

            <g data-signature-part="foundation">
              <g className={styles.layer} data-dimmed={dimLayer(0)}>
                <path className={styles.foundationTop} d="m112 438 207-120 222 128-207 120-222-128Z" />
                <path className={styles.foundationSide} d="M112 438v20l222 128 207-120v-20L334 566 112 438Z" />
                <path className={styles.line} d="M334 566v20m-194-148 179-104 194 112-179 104-194-112Z" />
                <path className={styles.faintLine} d="m172 473 179-104M214 497l179-104M256 522l179-104" />
              </g>
            </g>

            <g data-signature-part="frame">
              <g className={styles.layer} data-dimmed={dimLayer(1)}>
                <path className={styles.backFrame} d="M140 195v240M320 90v240M520 205v240M140 275l180-105 200 115M140 355l180-105 200 115" />
                <path className={styles.frameLine} d="M140 435V195L320 90l200 115v240M340 310v240M205 232v240M272 271v240M404 273v240M466 237v240" />
                <path className={styles.frameLine} d="m140 195 200 115 180-105M140 435l200 115 180-105" />
                <path className={styles.faintLine} d="m140 435 200-125M520 445 340 310" />
              </g>
            </g>

            <g data-signature-part="floor-one">
              <g className={styles.layer} data-dimmed={dimLayer(1)}>
                <path className={styles.slabTop} d="m140 355 180-105 200 115-180 105-200-115Z" />
                <path className={styles.slabSide} d="M140 355v8l200 115 180-105v-8L340 470 140 355Z" />
                <path className={styles.faintLine} d="m205 392 180-105M272 431l180-105M200 320l200 115M260 285l200 115" />
              </g>
            </g>

            <g data-signature-part="floor-two">
              <g className={styles.layer} data-dimmed={dimLayer(1)}>
                <path className={styles.slabTop} d="m140 275 180-105 200 115-180 105-200-115Z" />
                <path className={styles.slabSide} d="M140 275v8l200 115 180-105v-8L340 390 140 275Z" />
                <path className={styles.faintLine} d="m205 312 180-105M272 351l180-105M200 240l200 115M260 205l200 115" />
              </g>
            </g>

            <g data-signature-part="roof">
              <g className={styles.layer} data-dimmed={dimLayer(2)}>
                <path className={styles.roofTop} d="m130 195 190-111 212 122-190 111-212-122Z" />
                <path className={styles.roofSide} d="M130 195v10l212 122 190-111v-10L342 317 130 195Z" />
                <path className={styles.line} d="m152 195 168-98 190 109-168 98-190-109Z" />
                <path className={styles.skylight} d="m254 194 65-38 88 51-65 38-88-51Z" />
                <path className={styles.faintLine} d="m276 207 65-38M298 220l65-38M320 233l65-38" />
              </g>
            </g>

            <g data-signature-part="detail">
              <g className={styles.layer} data-dimmed={dimLayer(2)}>
                <path className={styles.detailLine} d="m154 294 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Z" />
                <path className={styles.detailLine} d="m354 398 37-22v42l-37 22v-42Zm62-36 37-22v42l-37 22v-42Zm62-36 28-16v42l-28 16v-42Z" />
                <path className={styles.detailLine} d="m154 374 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Z" />
                <path className={styles.detailLine} d="m354 478 37-22v42l-37 22v-42Zm62-36 37-22v42l-37 22v-42Zm62-36 28-16v42l-28 16v-42Z" />
              </g>
            </g>

            <g className={styles.measurements} aria-hidden="true">
              <path d="M92 451v28l222 128M87 456l10-6M309 612l10-6M553 216v230M547 216h12M547 446h12M140 174l180-105M136 169l8 10M316 64l8 10" />
              <text x="178" y="565" transform="rotate(30 178 565)">FOUNDATION</text>
              <text x="572" y="345" transform="rotate(-90 572 345)">STRUCTURE</text>
              <text x="209" y="114" transform="rotate(-30 209 114)">DETAIL</text>
            </g>
          </svg>
          <figcaption className={styles.drawingCaption}><span>Every line has a purpose.</span><span>An architectural illustration</span></figcaption>
        </figure>

        <div className={styles.inspector}>
          <p className={styles.inspectorLabel}>Explore the parts <span aria-hidden="true">↓</span></p>
          <div className={styles.controls} role="group" aria-label="Highlight a layer of the architectural drawing">
            {layers.map((layer, index) => (
              <button
                className={styles.layerButton}
                key={layer.name}
                type="button"
                disabled={!hydrated}
                aria-pressed={activeLayer === index}
                aria-controls={`${drawingId} ${descriptionId}`}
                onClick={() => setActiveLayer((current) => current === index ? null : index)}
              >
                <span aria-hidden="true">0{index + 1}</span>{layer.name}
              </button>
            ))}
          </div>
          <p className={styles.description} id={descriptionId} aria-live="polite" aria-atomic="true">
            <strong>{selectedLayer?.name ?? "A considered whole."}</strong>
            <span>{selectedLayer?.description ?? "Foundation, structure and detail. Each part belongs to the bigger picture."}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
