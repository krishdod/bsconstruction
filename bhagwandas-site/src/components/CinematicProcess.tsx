"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./CinematicProcess.module.css";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: "01",
    label: "The conversation",
    title: "Understand your vision.",
    description: "Talk through your needs, location and priorities.",
    details: ["Your needs", "Your location", "Your priorities"],
    image: "/about-1.webp",
    alt: "Construction team discussing plans together",
  },
  {
    number: "02",
    label: "The preparation",
    title: "Plan the work.",
    description: "Align the scope, materials and schedule before work begins.",
    details: ["The scope", "The materials", "The schedule"],
    image: "/imagery/drafting-plans.webp",
    alt: "Hands drafting architectural plans beside a ruler and rolled drawings",
  },
  {
    number: "03",
    label: "The construction",
    title: "Build with care.",
    description: "Coordinate the site and stay in touch as the work progresses.",
    details: ["Site coordination", "Careful work", "Clear communication"],
    image: "/project-2.webp",
    alt: "Construction worker beside steel reinforcement",
  },
];

export default function CinematicProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = gsap.matchMedia(section);
    motion.add({
      desktop: "(min-width: 1100px) and (min-height: 700px)",
      animate: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (!context.conditions?.animate) return;
      const chapterElements = Array.from(section.querySelectorAll<HTMLElement>("[data-process-chapter]"));

      if (!context.conditions.desktop) {
        chapterElements.forEach((chapter) => {
          const image = chapter.querySelector<HTMLElement>("[data-process-mobile-image]");
          const content = chapter.querySelector<HTMLElement>("[data-process-content]");
          const entrance = gsap.timeline({
            scrollTrigger: { trigger: chapter, start: "top 88%", once: true },
          });
          if (image) entrance.fromTo(image, { y: 18, opacity: 0.75 }, { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, 0);
          if (content) entrance.fromTo(content, { y: 16 }, { y: 0, duration: 0.6, ease: "power2.out" }, 0.08);
        });
        return;
      }

      const scenes = Array.from(section.querySelectorAll<HTMLElement>("[data-process-scene]"));
      const narrative = section.querySelector<HTMLElement>("[data-process-narrative]");
      const rail = section.querySelector<HTMLElement>("[data-process-progress]");

      chapterElements.forEach((chapter, index) => {
        const content = chapter.querySelector<HTMLElement>("[data-process-content]");
        const number = chapter.querySelector<HTMLElement>("[data-process-number]");
        const paths = section.querySelectorAll<SVGPathElement>(`[data-process-blueprint="${index}"] path`);
        const scene = scenes[index];
        const image = scene?.querySelector("img");

        if (content) {
          gsap.fromTo(content, { y: 32, opacity: 0.55 }, {
            y: 0, opacity: 1, ease: "none",
            scrollTrigger: { trigger: chapter, start: "top 85%", end: "top 45%", scrub: 0.5 },
          });
        }

        if (number) {
          gsap.fromTo(number, { color: "rgba(236, 198, 129, 0)" }, {
            color: "#ecc681", ease: "none",
            scrollTrigger: { trigger: chapter, start: "top 70%", end: "top 35%", scrub: 0.5 },
          });
        }

        if (paths.length) {
          gsap.fromTo(paths, { strokeDashoffset: 1 }, {
            strokeDashoffset: 0, stagger: 0.035, ease: "none",
            scrollTrigger: { trigger: chapter, start: "top 75%", end: "top 25%", scrub: 0.6 },
          });
        }

        if (index > 0 && scene && image) {
          gsap.timeline({
            scrollTrigger: { trigger: chapter, start: "top 75%", end: "top 30%", scrub: 0.65 },
          })
            .fromTo(scene,
              { opacity: 0, clipPath: "inset(100% 0 0 0)" },
              { opacity: 1, clipPath: "inset(0% 0 0 0)", ease: "none" },
            )
            .fromTo(image, { scale: 1.12 }, { scale: 1, ease: "none" }, 0);
        }
      });

      if (narrative && rail) {
        gsap.fromTo(rail, { scaleY: 0 }, {
          scaleY: 1, ease: "none", transformOrigin: "top",
          scrollTrigger: { trigger: narrative, start: "top 55%", end: "bottom 65%", scrub: 0.6 },
        });
      }
    });

    return () => motion.revert();
  }, []);

  return (
    <section ref={sectionRef} id="process" className={styles.section} aria-labelledby="process-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}><span>02 /</span> Our client commitment</p>
            <h2 id="process-title" className={styles.title}>A good build starts with a <span>good conversation.</span></h2>
          </div>
          <p className={styles.introduction}>We take the time to understand your plans, keep communication clear and pay attention to the work at every stage.</p>
        </div>

        <div className={styles.narrative} data-process-narrative>
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.visualFrame}>
              {chapters.map((chapter, index) => (
                <figure className={styles.scene} data-process-scene key={chapter.number} style={{ zIndex: index + 1 }}>
                  <Image src={chapter.image} alt="" fill sizes="(min-width: 1400px) 600px, 44vw" className={styles.sceneImage} />
                  <div className={styles.sceneShade} />
                  <figcaption className={styles.sceneCaption}>
                    <span className={styles.sceneNumber}>{chapter.number}</span>
                    <span><small>From idea to execution</small>{chapter.label}</span>
                  </figcaption>
                </figure>
              ))}

              <div className={styles.visualTop}><span>B+S / The process</span><span>01 — 03</span></div>
              <span className={`${styles.corner} ${styles.cornerTop}`} />
              <span className={`${styles.corner} ${styles.cornerBottom}`} />

              <svg className={styles.blueprint} viewBox="0 0 520 560" fill="none" aria-hidden="true">
                <g className={styles.guides}>
                  <path d="M35 370 260 500 485 370M35 240 260 370 485 240M260 35V530M20 405 470 145M50 145 500 405" />
                  <circle cx="260" cy="305" r="210" strokeDasharray="2 10" />
                  <path d="M78 450 235 540M75 444 75 456M235 534 235 546M448 225V375M442 225H454M442 375H454" />
                </g>
                <g className={styles.blueprintLines} data-process-blueprint="0">
                  <path pathLength={1} d="m70 355 190-110 190 110-190 110L70 355Z" />
                  <path pathLength={1} d="M70 355v22l190 110 190-110v-22M260 465v22" />
                  <path pathLength={1} d="m97 355 163-94 163 94M151 402l163-94M205 434l163-95" />
                </g>
                <g className={styles.blueprintLines} data-process-blueprint="1">
                  <path pathLength={1} d="M120 355V182l140-81 140 81v173l-140 81-140-81Z" />
                  <path pathLength={1} d="m120 182 140 81 140-81M260 263v173M260 101v80M120 263l140 81 140-81" />
                  <path pathLength={1} d="m120 182 140-81 140 81-140 81-140-81Z" />
                </g>
                <g className={styles.blueprintLines} data-process-blueprint="2">
                  <path pathLength={1} d="M154 224v45l27 16v-45l-27-16ZM206 254v45l27 16v-45l-27-16Z" />
                  <path pathLength={1} d="M154 302v45l27 16v-45l-27-16ZM206 332v45l27 16v-45l-27-16Z" />
                  <path pathLength={1} d="M287 271v45l27-16v-45l-27 16ZM340 240v45l27-16v-45l-27 16Z" />
                  <path pathLength={1} d="M287 349v45l27-16v-45l-27 16ZM340 318v45l27-16v-45l-27 16Z" />
                  <path pathLength={1} d="M100 163 260 71 420 163M260 48v23M250 48h20" />
                </g>
              </svg>
              <span className={styles.visualCoordinate}>Care in every line.</span>
            </div>

            <div className={styles.visualFooter}><span>Every stage. Connected.</span><span>Conversation → Construction</span></div>
            <div className={styles.rail}>
              <span className={styles.railTrack}><span data-process-progress /></span>
              {chapters.map((chapter) => <span className={styles.railMark} key={chapter.number}>{chapter.number}</span>)}
            </div>
          </div>

          <ol className={styles.chapters}>
            {chapters.map((chapter) => (
              <li className={styles.chapter} data-process-chapter key={chapter.number}>
                <div className={styles.mobileImage} data-process-mobile-image>
                  <Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 599px) 90vw, (max-width: 1399px) 44vw, 590px" />
                </div>
                <div className={styles.chapterContent} data-process-content>
                  <div className={styles.chapterTop}>
                    <span className={styles.chapterNumber} data-process-number aria-hidden="true">{chapter.number}</span>
                    <p className={styles.chapterLabel}>{chapter.label}</p>
                  </div>
                  <h3 className={styles.chapterTitle}>{chapter.title}</h3>
                  <p className={styles.chapterDescription}>{chapter.description}</p>
                  <ul className={styles.details} aria-label={`Focus of stage ${chapter.number}`}>
                    {chapter.details.map((detail) => <li key={detail}><span aria-hidden="true">+</span>{detail}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className={styles.endnote}><span>01 / Listen</span><span>02 / Plan</span><span>03 / Build</span></div>
    </section>
  );
}
