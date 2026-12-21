"use client";

import Image from "next/image";
import { fallbackProcess } from "@/lib/fallbackContent";
import type { ProcessChapter } from "@/lib/siteContent";
import { siteConfig } from "@/config/site.config";
import { imageSource, imageBlur } from "@/lib/imagery";
import { useEffect, useRef } from "react";
import { LazyMotion, m, useReducedMotion } from "framer-motion";
import { useSiteSettings } from "./SiteSettings";
import styles from "./CinematicProcess.module.css";

const loadAnimationFeatures = () => import("./process-animation-features").then((module) => module.default);

const hindiStages = [
  { label: "पहली बातचीत", title: "आपकी सोच को समझें।", description: "अपनी ज़रूरतों, स्थान और प्राथमिकताओं पर चर्चा करें।", details: ["आपकी ज़रूरतें", "आपका स्थान", "आपकी प्राथमिकताएँ"], alt: "निर्माण टीम मिलकर योजना पर चर्चा कर रही है" },
  { label: "काम की तैयारी", title: "काम की योजना बनाएँ।", description: "काम शुरू होने से पहले दायरा, सामग्री और समय-सारणी तय करें।", details: ["काम का दायरा", "सामग्री", "समय-सारणी"], alt: "रूलर और लपेटे हुए चित्रों के पास हाथ से बनती वास्तु योजना" },
  { label: "निर्माण का चरण", title: "सावधानी से निर्माण करें।", description: "निर्माण स्थल पर तालमेल बनाएँ और काम बढ़ने के साथ संवाद जारी रखें।", details: ["स्थल पर तालमेल", "सावधानी से काम", "स्पष्ट संवाद"], alt: "स्टील की सरियों के पास निर्माण कर्मी" },
];

export default function CinematicProcess({ chapters = fallbackProcess }: { chapters?: ProcessChapter[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const displayChapters = chapters.map((chapter, index) => {
    const bundled = fallbackProcess[index];
    const isBundledCopy = bundled && chapter.title === bundled.title && chapter.label === bundled.label
      && chapter.description === bundled.description && chapter.alt === bundled.alt
      && chapter.details.join("\0") === bundled.details.join("\0");
    return hindi && isBundledCopy
      ? { ...chapter, ...hindiStages[index], lang: "hi" }
      : { ...chapter, lang: "en" };
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let disposed = false;
    let requested = false;
    let nearby = false;
    let observer: IntersectionObserver | undefined;
    let stopMotion: (() => void) | undefined;
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");

    const startAnimation = async () => {
      if (disposed || requested || !nearby || !preference.matches) return;
      requested = true;
      observer?.disconnect();
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        // An earlier language/chapter render may finish loading after cleanup.
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const motion = gsap.matchMedia(section);
        stopMotion = () => motion.revert();
        motion.add({
          desktop: "(min-width: 1100px) and (min-height: 700px) and (hover: hover) and (pointer: fine)",
          animate: "(prefers-reduced-motion: no-preference)",
        }, (context) => {
          if (!context.conditions?.animate) return;
          const chapterElements = Array.from(section.querySelectorAll<HTMLElement>("[data-process-chapter]"));

          if (!context.conditions.desktop) {
            chapterElements.forEach((chapter) => {
              const image = chapter.querySelector<HTMLElement>("[data-process-mobile-image]");
              const content = chapter.querySelector<HTMLElement>("[data-process-content]");
              const number = chapter.querySelector<HTMLElement>("[data-process-number]");
              const entrance = gsap.timeline({
                scrollTrigger: { trigger: content ?? chapter, start: "top 92%", once: true },
              });
              if (content) entrance.fromTo(content, { y: 26, opacity: 0.75 }, { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, 0);
              if (number) entrance.fromTo(number, { color: "rgba(236, 198, 129, 0)" }, { color: "#ecc681", duration: 0.65 }, 0.12);
              if (image) {
                const photograph = image.querySelector("img");
                const drafting = image.querySelectorAll("[data-process-mobile-drawing] path");
                const scan = image.querySelector("[data-process-mobile-scan]");
                const progress = image.querySelector("[data-process-mobile-meter]");
                const scene = gsap.timeline({
                  defaults: { ease: "none" },
                  scrollTrigger: { trigger: image, start: "top 92%", end: "bottom 40%", scrub: 0.3, invalidateOnRefresh: true },
                });
                if (photograph) scene.fromTo(photograph, { scale: 1.12, yPercent: -3 }, { scale: 1, yPercent: 0, duration: 1 }, 0);
                if (drafting.length) scene.fromTo(drafting, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.035, duration: 0.65 }, 0.1);
                if (scan) scene.fromTo(scan, { x: 14, opacity: 0.7 }, { x: () => image.clientWidth - 14, opacity: 0, duration: 1 }, 0);
                if (progress) scene.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1, transformOrigin: "left" }, 0);
              }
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
      } catch {
        // The static chapter content stays usable if an animation chunk fails.
        stopMotion?.();
        stopMotion = undefined;
      }
    };

    const onPreferenceChange = () => { void startAnimation(); };
    preference.addEventListener("change", onPreferenceChange);
    if (typeof IntersectionObserver === "undefined") {
      nearby = true;
      void startAnimation();
    } else {
      observer = new IntersectionObserver(([entry]) => {
        nearby = entry.isIntersecting;
        void startAnimation();
      }, { rootMargin: "500px 0px" });
      observer.observe(section);
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      preference.removeEventListener("change", onPreferenceChange);
      stopMotion?.();
    };
  }, [chapters, language]);

  return (
    <LazyMotion features={loadAnimationFeatures} strict>
    <section ref={sectionRef} id="process" className={styles.section} aria-labelledby="process-title" lang={language}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}><span>02 /</span> {hindi ? "आपके प्रति हमारी प्रतिबद्धता" : "Our client commitment"}</p>
            <h2 id="process-title" className={styles.title}>{hindi ? <>अच्छे निर्माण की शुरुआत <span>अच्छी बातचीत से होती है।</span></> : <>A good build starts with a <span>good conversation.</span></>}</h2>
          </div>
          <p className={styles.introduction}>{hindi ? "हम आपकी योजना समझने के लिए समय देते हैं, स्पष्ट संवाद रखते हैं और हर चरण में काम पर ध्यान देते हैं।" : "We take the time to understand your plans, keep communication clear and pay attention to the work at every stage."}</p>
        </div>

        <div className={styles.narrative} data-process-narrative>
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.visualFrame}>
              {displayChapters.map((chapter, index) => (
                <figure className={styles.scene} data-process-scene key={chapter.number} style={{ zIndex: index + 1 }}>
                  <Image src={imageSource(chapter.image)} placeholder="blur" blurDataURL={imageBlur(chapter.image)} alt="" fill sizes="(min-width: 1400px) 600px, 44vw" className={styles.sceneImage} />
                  <div className={styles.sceneShade} />
                  <figcaption className={styles.sceneCaption}>
                    <span className={styles.sceneNumber}>{chapter.number}</span>
                    <span><small>{hindi ? "विचार से निर्माण तक" : "From idea to execution"}</small><span lang={chapter.lang}>{chapter.label}</span></span>
                  </figcaption>
                </figure>
              ))}

              <div className={styles.visualTop}><span>{siteConfig.brand.shortCode} / {hindi ? "काम के चरण" : "The process"}</span><span>01 - 03</span></div>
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
              <span className={styles.visualCoordinate}>{hindi ? "हर रेखा में सावधानी।" : "Care in every line."}</span>
            </div>

            <div className={styles.visualFooter}><span>{hindi ? "हर चरण। एक साथ।" : "Every stage. Connected."}</span><span>{hindi ? "बातचीत → निर्माण" : "Conversation → Construction"}</span></div>
            <div className={styles.rail}>
              <span className={styles.railTrack}><span data-process-progress /></span>
              {chapters.map((chapter) => <span className={styles.railMark} key={chapter.number}>{chapter.number}</span>)}
            </div>
          </div>

          <ol className={styles.chapters}>
            {displayChapters.map((chapter, index) => (
              <li className={styles.chapter} data-process-chapter key={chapter.number}>
                <div className={styles.mobileImage} data-process-mobile-image>
                  <Image src={imageSource(chapter.image)} placeholder="blur" blurDataURL={imageBlur(chapter.image)} alt={chapter.alt} lang={chapter.lang} fill sizes="(max-width: 599px) 90vw, (max-width: 1399px) 44vw, 590px" />
                  <div className={styles.mobileImageShade} aria-hidden="true" />
                  <div className={styles.mobileImageHeading} aria-hidden="true"><span>{siteConfig.brand.shortCode} / {hindi ? "स्थल के नोट्स" : "Field notes"}</span><span>{chapter.number} / 03</span></div>
                  <svg className={styles.mobileDrafting} viewBox="0 0 420 280" fill="none" aria-hidden="true">
                    <g className={styles.mobileDrawingGuides}>
                      <path d="M18 56V18h38M364 18h38v38M18 224v38h38M364 262h38v-38M32 243h356M32 238v10M388 238v10M388 64v162M383 64h10M383 226h10" />
                      <path d="M80 239v8M136 239v8M192 239v8M248 239v8M304 239v8M360 239v8" />
                    </g>
                    <g className={styles.mobileDrawingLines} data-process-mobile-drawing>
                      <path pathLength={1} d="m228 196 64-37 76 44-64 37-76-44Zm0 0v9l76 44 64-37v-9M304 240v9" />
                      {index > 0 && <path pathLength={1} d="M242 190v-67l50-29 62 36v67M242 123l62 36 50-29M304 159v73M242 157l62 36 50-29" />}
                      {index > 1 && <path pathLength={1} d="m234 122 58-34 70 41-58 34-70-41ZM254 154v22l14 8v-22l-14-8Zm27 16v22l14 8v-22l-14-8Zm34 15v22l14-8v-22l-14 8Z" />}
                    </g>
                  </svg>
                  <span className={styles.mobileScan} data-process-mobile-scan aria-hidden="true" />
                  <span className={styles.mobileMeter} aria-hidden="true"><b data-process-mobile-meter /></span>
                </div>
                <div className={styles.chapterContent} data-process-content>
                  <div className={styles.chapterTop}>
                    <span className={styles.chapterNumber} data-process-number aria-hidden="true">{chapter.number}</span>
                    <p className={styles.chapterLabel} lang={chapter.lang}>{chapter.label}</p>
                  </div>
                  <h3 className={styles.chapterTitle} lang={chapter.lang}>{chapter.title}</h3>
                  <p className={styles.chapterDescription} lang={chapter.lang}>{chapter.description}</p>
                  <m.ul className={styles.details} aria-label={hindi ? `चरण ${chapter.number} के मुख्य बिंदु` : `Focus of stage ${chapter.number}`} initial="rest" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={{ rest: {}, visible: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}>
                    {chapter.details.map((detail) => <m.li key={detail} lang={chapter.lang} variants={{ rest: { y: reduce ? 0 : 10 }, visible: { y: 0, transition: { duration: reduce ? 0 : 0.45 } } }}><span aria-hidden="true">+</span>{detail}</m.li>)}
                  </m.ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className={styles.endnote}><span>01 / {hindi ? "समझें" : "Listen"}</span><span>02 / {hindi ? "योजना बनाएँ" : "Plan"}</span><span>03 / {hindi ? "निर्माण करें" : "Build"}</span></div>
    </section>
    </LazyMotion>
  );
}
