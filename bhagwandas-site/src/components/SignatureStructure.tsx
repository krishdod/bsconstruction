"use client";

import { useEffect, useId, useRef, useState } from "react";
import { siteConfig } from "@/config/site.config";
import InquiryLink from "./InquiryLink";
import { useSiteSettings } from "./SiteSettings";
import styles from "./SignatureStructure.module.css";

const copy = {
  en: {
    eyebrow: "An idea, made tangible", title: ["From a line.", "To a landmark."],
    statement: "Follow one architectural concept from its first drawing to the final detail. Same perspective. A different possibility at every step.",
    cta: "Shape your next project", study: "Architectural concept", explore: "Choose a construction stage", replay: "Replay the build", illustration: "Concept illustration · not a completed project",
    stages: [
      { name: "Blueprint", heading: "First, a clear intention.", description: "A measured drawing connects the footprint, openings and proportions before the first material arrives.", material: "Lines / levels / proportions" },
      { name: "Structure", heading: "Then, the framework.", description: "The foundation, columns and floor plates bring the same drawing into three dimensions. Each element has a place.", material: "Foundation / frame / slabs" },
      { name: "Finish", heading: "Finally, a place to belong.", description: "A warm facade, glazed openings and planted edges complete the concept without changing its underlying geometry.", material: "Facade / light / landscape" },
    ],
    svgTitle: "One building concept, from blueprint to finished exterior", svgDescription: "A consistent isometric view of a three-storey building. Select blueprint, structural frame or finished exterior to explore its construction stages.",
  },
  hi: {
    eyebrow: "एक विचार, साकार होता हुआ", title: ["एक रेखा से।", "नई पहचान तक।"],
    statement: "एक वास्तु अवधारणा को पहली ड्रॉइंग से अंतिम रूप तक देखें। नज़रिया वही, हर चरण में एक नई संभावना।",
    cta: "अपने अगले प्रोजेक्ट को आकार दें", study: "वास्तु अवधारणा", explore: "निर्माण का चरण चुनें", replay: "निर्माण फिर से देखें", illustration: "अवधारणा चित्रण · पूर्ण किया हुआ प्रोजेक्ट नहीं",
    stages: [
      { name: "नक्शा", heading: "पहले, स्पष्ट सोच।", description: "पहली सामग्री आने से पहले एक मापी हुई ड्रॉइंग नींव, खुली जगहों और अनुपातों को जोड़ती है।", material: "रेखाएँ / स्तर / अनुपात" },
      { name: "ढांचा", heading: "फिर, मजबूत ढांचा।", description: "नींव, स्तंभ और फ्लोर स्लैब उसी ड्रॉइंग को तीन आयाम देते हैं। हर हिस्से की अपनी जगह है।", material: "नींव / ढांचा / स्लैब" },
      { name: "अंतिम रूप", heading: "आखिर में, एक अपना स्थान।", description: "गर्म रंगों वाला बाहरी भाग, काँच की खिड़कियाँ और हरियाली उसी मूल ज्यामिति को एक संपूर्ण रूप देते हैं।", material: "बाहरी भाग / रोशनी / हरियाली" },
    ],
    svgTitle: "एक इमारत की अवधारणा, नक्शे से अंतिम रूप तक", svgDescription: "तीन मंज़िला इमारत का एक समान सममित दृश्य। निर्माण के चरण देखने के लिए नक्शा, ढांचा या अंतिम रूप चुनें।",
  },
};

export default function SignatureStructure() {
  const { language } = useSiteSettings();
  const text = copy[language];
  const [stage, setStage] = useState(0);
  const drawingRef = useRef<HTMLElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const manuallySelected = useRef(false);
  const id = useId();
  const clearSequence = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    const drawing = drawingRef.current;
    if (!drawing) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (manuallySelected.current) return;
      if (preference.matches) { setStage(2); return; }
      timers.current = [setTimeout(() => setStage(1), 1000), setTimeout(() => setStage(2), 2400)];
    }, { threshold: 0.25 });
    observer.observe(drawing);
    const onPreference = () => {
      if (!preference.matches) return;
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    preference.addEventListener("change", onPreference);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onPreference);
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  const selectStage = (next: number) => {
    manuallySelected.current = true;
    clearSequence();
    setStage(next);
  };
  const replay = () => {
    manuallySelected.current = true;
    clearSequence();
    setStage(0);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.current = [setTimeout(() => setStage(1), 1000), setTimeout(() => setStage(2), 2400)];
    }
  };

  return (
    <section id="build-sequence" className={styles.section} aria-labelledby={`${id}-heading`} lang={language}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true">✳</span>{text.eyebrow}</p>
          <h2 id={`${id}-heading`} className={styles.title}>{text.title.map((line) => <span key={line}>{line}</span>)}</h2>
          <p className={styles.statement}>{text.statement}</p>
          <InquiryLink className={styles.cta}>{text.cta}<span aria-hidden="true">↗</span></InquiryLink>
          <div className={styles.stageCopy} aria-live="polite" aria-atomic="true">
            <span className={styles.stageNumber} aria-hidden="true">0{stage + 1}</span>
            <div><h3>{text.stages[stage].heading}</h3><p>{text.stages[stage].description}</p><small>{text.stages[stage].material}</small></div>
          </div>
        </div>
        <figure ref={drawingRef} className={styles.drawing} data-stage={stage}>
          <div className={styles.drawingHeading}><span>{siteConfig.brand.shortCode} / {text.study}</span><span aria-hidden="true">ISO / 030°</span></div>
          <div className={styles.controls} role="group" aria-label={text.explore}>
            {text.stages.map((item, index) => <button key={item.name} type="button" className={styles.stageButton} aria-pressed={stage === index} aria-controls={`${id}-drawing`} onClick={() => selectStage(index)}><span aria-hidden="true">0{index + 1}</span>{item.name}<i aria-hidden="true" /></button>)}
          </div>
          <svg id={`${id}-drawing`} className={styles.svg} viewBox="0 0 660 680" role="img" aria-labelledby={`${id}-svg-title ${id}-svg-description`}>
            <title id={`${id}-svg-title`}>{text.svgTitle}</title><desc id={`${id}-svg-description`}>{text.svgDescription}</desc>
            <defs>
              <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b0c8c1" /><stop offset="1" stopColor="#3e625e" /></linearGradient>
              <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0.9" y2="1"><stop stopColor="#eadbc0" /><stop offset="1" stopColor="#bb9870" /></linearGradient>
            </defs>
            <g className={styles.guides} aria-hidden="true"><circle cx="330" cy="335" r="270" /><circle cx="330" cy="335" r="244" strokeDasharray="2 9" /><path d="M330 42v28M330 600v28M38 335h28M595 335h28M124 129l20 20M516 521l20 20M124 541l20-20M516 149l20-20" /><path d="m66 438 264 152 264-152M85 241 330 100 575 241M330 70v520" strokeDasharray="3 7" /><text x="330" y="33" textAnchor="middle">0°</text><text x="639" y="338" textAnchor="middle">90°</text><text x="330" y="649" textAnchor="middle">180°</text><text x="19" y="338" textAnchor="middle">270°</text></g>
            <circle className={styles.orbit} cx="330" cy="335" r="270" pathLength="1" transform="rotate(-90 330 335)" aria-hidden="true" />
            <g className={styles.foundation}><path className={styles.foundationTop} d="m112 438 207-120 222 128-207 120-222-128Z" /><path className={styles.foundationSide} d="M112 438v20l222 128 207-120v-20L334 566 112 438Z" /><path className={styles.line} d="M334 566v20m-194-148 179-104 194 112-179 104-194-112Z" /><path className={styles.faintLine} d="m172 473 179-104M214 497l179-104M256 522l179-104" /></g>
            <g className={styles.frame}><path className={styles.backFrame} d="M140 195v240M320 90v240M520 205v240M140 275l180-105 200 115M140 355l180-105 200 115" /><path className={styles.frameLine} d="M140 435V195L320 90l200 115v240M340 310v240M205 232v240M272 271v240M404 273v240M466 237v240" /><path className={styles.frameLine} d="m140 195 200 115 180-105M140 435l200 115 180-105" /></g>
            <g className={styles.floorOne}><path className={styles.slabTop} d="m140 355 180-105 200 115-180 105-200-115Z" /><path className={styles.slabSide} d="M140 355v8l200 115 180-105v-8L340 470 140 355Z" /><path className={styles.faintLine} d="m205 392 180-105M272 431l180-105M200 320l200 115M260 285l200 115" /></g>
            <g className={styles.floorTwo}><path className={styles.slabTop} d="m140 275 180-105 200 115-180 105-200-115Z" /><path className={styles.slabSide} d="M140 275v8l200 115 180-105v-8L340 390 140 275Z" /><path className={styles.faintLine} d="m205 312 180-105M272 351l180-105M200 240l200 115M260 205l200 115" /></g>
            <g className={styles.exterior}>
              <path fill={`url(#${id}-wall)`} stroke="#68563d" d="m140 205 200 115v230L140 435V205Z" /><path fill="#a88c68" stroke="#68563d" d="m340 320 180-105v230L340 550V320Z" />
              <path className={styles.facadeLines} d="m140 283 200 115 180-105M140 363l200 115 180-105M205 243v225M272 282v225M404 283v225M466 247v225" />
              <g fill={`url(#${id}-glass)`} className={styles.windows}>
                <path d="m154 231 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Z" /><path d="m154 311 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Z" /><path d="m154 391 38 22v42l-38-22v-42Zm66 38 38 22v42l-38-22v-42Z" />
                <path d="m354 337 37-22v42l-37 22v-42Zm62-36 37-22v42l-37 22v-42Zm62-36 28-16v42l-28 16v-42Z" /><path d="m354 417 37-22v42l-37 22v-42Zm62-36 37-22v42l-37 22v-42Zm62-36 28-16v42l-28 16v-42Z" /><path d="m354 497 37-22v42l-37 22v-42Zm62-36 37-22v42l-37 22v-42Zm62-36 28-16v42l-28 16v-42Z" />
              </g>
              <path className={styles.warmWindow} d="m220 349 38 22v42l-38-22v-42Zm196 112 37-22v42l-37 22v-42Z" /><path className={styles.door} d="m286 453 38 22v66l-38-22v-66Z" /><path className={styles.doorLine} d="m305 464v65m11-38v8" /><path className={styles.windowReflection} d="m160 235 15 8v42m111 107 15 8v42m61-102 12-7v34m53 31 12-7v34" />
            </g>
            <g className={styles.roof}><path className={styles.roofTop} d="m130 195 190-111 212 122-190 111-212-122Z" /><path className={styles.roofSide} d="M130 195v10l212 122 190-111v-10L342 317 130 195Z" /><path className={styles.line} d="m152 195 168-98 190 109-168 98-190-109Z" /><path className={styles.skylight} d="m254 194 65-38 88 51-65 38-88-51Z" /><path className={styles.faintLine} d="m276 207 65-38M298 220l65-38M320 233l65-38" /></g>
            <g className={styles.landscape}><path className={styles.pathway} d="m287 521 37 21-21 13-37-21 21-13Zm-25 15 37 21-21 12-37-21 21-12Z" /><path className={styles.planter} d="m119 457 48 28 20-12-48-27-20 11Zm334 37 52-30 20 11-52 30-20-11Z" /><path className={styles.plant} d="m143 465-9-21 11 4 1-14 8 17 9-2-7 24m326 12-6-21 9 6 5-19 5 12 11-4-11 21" /><path className={styles.treeTrunk} d="M109 439v-48m439 66v-49" /><path className={styles.treeLeaf} d="M109 354c-23 6-27 49 0 51 27-2 24-45 0-51Zm439 17c-24 5-26 50 0 53 27-2 24-47 0-53Z" /></g>
            <g className={styles.measurements} aria-hidden="true"><path d="M92 451v28l222 128M87 456l10-6M309 612l10-6M553 216v230M547 216h12M547 446h12M140 174l180-105M136 169l8 10M316 64l8 10" /><text x="178" y="565" transform="rotate(30 178 565)">X / 12.50</text><text x="572" y="345" transform="rotate(-90 572 345)">Z / 09.60</text><text x="209" y="114" transform="rotate(-30 209 114)">Y / 10.80</text></g>
          </svg>
          <figcaption className={styles.drawingCaption}><span>{text.illustration}</span><button type="button" onClick={replay}><span aria-hidden="true">↻</span>{text.replay}</button></figcaption>
        </figure>
      </div>
    </section>
  );
}
