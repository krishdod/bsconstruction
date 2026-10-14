"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brandFor, siteConfig } from "@/config/site.config";
import { imageBlur, imageSource } from "@/lib/imagery";
import type { ProjectStory as Story, StoryLanguage } from "@/lib/projectStories";
import InquiryLink from "./InquiryLink";
import { useSiteSettings } from "./SiteSettings";
import styles from "./ProjectStory.module.css";

function PlanDrawing({ variant, hindi }: { variant: Story["variant"]; hindi: boolean }) {
  return (
    <svg viewBox="0 0 720 500" role="img" aria-label={hindi ? "नमूना योजना का संकल्पनात्मक रेखाचित्र" : "Schematic floor plan for this sample design study"} className={styles.planDrawing}>
      <g className={styles.planGrid}>
        {[80, 180, 280, 380, 480, 580, 680].map((x) => <path key={`x${x}`} d={`M${x} 30V470`} />)}
        {[50, 150, 250, 350, 450].map((y) => <path key={`y${y}`} d={`M40 ${y}H680`} />)}
      </g>
      <g className={styles.planWalls}>
        <path d="M100 100H620V400H100V100Z" />
        {variant === "structure" && <><path d="M280 100V200H440V100M280 400V300H440V400M100 200H280M440 200H620M100 300H280M440 300H620" /><path className={styles.planAccent} d="M280 200H440V300H280Z" /></>}
        {variant === "detail" && <><path d="M100 260H280M440 260H620M280 100V190M280 260V400M440 100V190M440 260V400" /><path className={styles.planAccent} d="M280 190H440V260H280Z" />{[290, 305, 320, 335, 350, 365, 380, 395, 410, 425].map((x) => <path key={x} d={`M${x} 285V370`} />)}</>}
        {variant === "interior" && <><path d="M100 180H200M500 100V190M500 300V400M500 300H620" /><path className={styles.planAccent} d="M140 205H250V335H140ZM160 355H330V375H160Z" /><path d="M355 175H455V285H355ZM335 190V220M475 190V220M335 240V270M475 240V270M520 130H595V155H520Z" /></>}
      </g>
      <g className={styles.planColumns}>
        {[100, 280, 440, 620].flatMap((x) => [100, 400].map((y) => <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" />))}
      </g>
      <g className={styles.planDimensions}><path d="M100 70H620M100 60V80M620 60V80M70 100V400M60 100H80M60 400H80" /><path d="M650 120V70l-7 14m7-14 7 14" /></g>
      <g className={styles.planLabels}>
        <text x="360" y="56" textAnchor="middle">{hindi ? "केवल संकल्पना · मापानुसार नहीं" : "CONCEPT ONLY · NOT TO SCALE"}</text>
        <text x="650" y="146" textAnchor="middle">N</text>
        {variant === "structure" && <><text x="360" y="254" textAnchor="middle">{hindi ? "आँगन" : "COURT"}</text><text x="190" y="255" textAnchor="middle">{hindi ? "उपयोगी जगह" : "FLEXIBLE"}</text><text x="530" y="255" textAnchor="middle">{hindi ? "सेवाएँ" : "SERVICES"}</text></>}
        {variant === "detail" && <><text x="360" y="231" textAnchor="middle">{hindi ? "रोशनी" : "LIGHT"}</text><text x="190" y="220" textAnchor="middle">{hindi ? "प्रवेश" : "ENTRY"}</text><text x="530" y="320" textAnchor="middle">{hindi ? "रास्ता" : "ROUTE"}</text></>}
        {variant === "interior" && <><text x="195" y="279" textAnchor="middle">{hindi ? "बैठक" : "LIVING"}</text><text x="405" y="235" textAnchor="middle">{hindi ? "भोजन" : "DINING"}</text><text x="560" y="365" textAnchor="middle">{hindi ? "भंडारण" : "STORE"}</text></>}
        <text x="100" y="440">{hindi ? "अध्ययन / योजना 01" : "STUDY / PLAN 01"}</text>
        <text x="620" y="440" textAnchor="end">{hindi ? "चित्र केवल उदाहरण है" : "ILLUSTRATIVE DRAWING"}</text>
      </g>
    </svg>
  );
}

function BuildDrawing({ stage, variant }: { stage: number; variant: Story["variant"] }) {
  return (
    <svg viewBox="0 0 800 540" aria-hidden="true" className={styles.buildDrawing} data-stage={stage}>
      <g className={styles.siteGrid}>
        {[0, 1, 2, 3, 4, 5].map((n) => <path key={n} d={`M${70 + n * 50} ${300 - n * 26}l350 182M${380 + n * 50} ${117 + n * 26}l-350 182`} />)}
      </g>
      <path className={styles.baseSlab} d="m150 350 250-130 250 130-250 130Z" />
      <g className={styles.wireframe}>
        <path d="M150 350V175L400 45l250 130v175L400 480 150 350Zm0-175 250 130 250-130M400 305v175M275 240v175M525 240v175M400 45v175M275 110v175M525 110v175M150 262l250 131 250-131" />
        <path d="m150 350 250-130 250 130M150 175l250 130 250-130" />
      </g>
      <g className={styles.buildFrame}>
        <path d="M150 350V175M275 415V240M400 480V305M525 415V240M650 350V175M400 220V45M275 285V110M525 285V110" />
        <path d="m150 175 250 130 250-130L400 45 150 175Zm0 87 250 131 250-131M400 45v260M275 110l250 130M525 110 275 240" />
      </g>
      <g className={styles.buildFinish}>
        <path className={styles.frontWall} d="m150 175 250 130v175L150 350Z" />
        <path className={styles.sideWall} d="m400 305 250-130v175L400 480Z" />
        <path className={styles.roofPlane} d="m150 175 250-130 250 130-250 130Z" />
        <path className={styles.window} d="m180 221 74 38v62l-74-38ZM284 275l76 39v62l-76-39ZM432 315l73-38v62l-73 38ZM535 261l76-39v62l-76 39Z" />
        <path className={styles.finishDetail} d={variant === "interior" ? "m165 340 220 114M165 326l220 114M165 312l220 114M415 454l220-114M415 440l220-114" : "m165 326 220 114M415 440l220-114M400 305v175"} />
        {variant === "detail" && <path className={styles.finishDetail} d="m180 350 70 37v-15l35 18v-15l35 18v-15l35 18v-15l30 16" />}
      </g>
      <g className={styles.buildMarkers}><path d="M120 345 90 330M400 508v-20M680 345l30-15" /><circle cx="400" cy="45" r="6" /></g>
    </svg>
  );
}

export default function ProjectStory({ story, nextStory }: { story: Story; nextStory: { slug: string; title: Record<StoryLanguage, string> } }) {
  const { language, theme, setLanguage, setTheme } = useSiteSettings();
  const [stage, setStage] = useState(0);
  const hindi = language === "hi";
  const copy = story.copy[language];
  const brand = brandFor(language);
  const currentStage = copy.stages[stage];

  return (
    <div className={styles.page} lang={language}>
      <a href="#story-content" className="skip-link">{hindi ? "मुख्य सामग्री पर जाएँ" : "Skip to content"}</a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label={`${brand.fullName} ${hindi ? "मुख्य पृष्ठ" : "home"}`}>
          <Image src={siteConfig.brand.logoPath} alt="" width={38} height={57} loading="eager" unoptimized />
          <span>{brand.name}<small>{brand.suffix}</small></span>
        </Link>
        <div className={styles.settings} role="group" aria-label={hindi ? "भाषा और रंग" : "Language and appearance"}>
          <button type="button" lang="en" aria-pressed={language === "en"} aria-label="EN: Read in English" onClick={() => setLanguage("en")}>EN</button>
          <button type="button" lang="hi" aria-pressed={language === "hi"} aria-label="हिं: हिंदी में पढ़ें" onClick={() => setLanguage("hi")}>हिं</button>
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={hindi ? (theme === "dark" ? "हल्के रंग चुनें" : "गहरे रंग चुनें") : (theme === "dark" ? "Switch to light theme" : "Switch to dark theme")}><span aria-hidden="true">{theme === "dark" ? "☀" : "◐"}</span></button>
        </div>
      </header>

      <main id="story-content" className={styles.main}>
        <div className={styles.heroCopy}>
          <Link href="/#projects" className={styles.back}>← {hindi ? "सभी अध्ययन" : "All studies"}</Link>
          <p className={styles.kicker}>{hindi ? "संकल्पना अध्ययन" : "Concept study"}<span aria-hidden="true"> / </span>{copy.category}</p>
          <h1>{copy.title}</h1>
          <p className={styles.introduction}>{copy.introduction}</p>
          <dl className={styles.projectFacts}>
            <div><dt>{hindi ? "उदाहरण का स्थान" : "Sample location"}</dt><dd>{copy.location}</dd></div>
            <div><dt>{hindi ? "उदाहरण का क्षेत्रफल" : "Sample scale"}</dt><dd>{copy.scale}</dd></div>
            <div><dt>{hindi ? "अध्ययन की स्थिति" : "Study status"}</dt><dd>{hindi ? "केवल उदाहरणात्मक संकल्पना" : "Illustrative concept only"}</dd></div>
          </dl>
        </div>

        <figure className={styles.heroImage}>
          <Image src={imageSource(story.image)} blurDataURL={imageBlur(story.image)} placeholder="blur" alt={story.imageAlt[language]} fill sizes="(max-width: 767px) calc(100vw - 40px), (min-width: 1400px) 1280px, calc(100vw - 96px)" preload style={{ objectPosition: story.imagePosition }} />
          <figcaption>{hindi ? "संदर्भ चित्र · कंपनी की पूर्ण परियोजना नहीं" : "Illustrative reference · Not a completed company project"}</figcaption>
        </figure>

        <section className={styles.briefSection} aria-labelledby="story-brief">
          <div><p className={styles.kicker}>01 / {hindi ? "प्रस्ताव" : "The brief"}</p><h2 id="story-brief">{hindi ? "सही सवाल से शुरुआत।" : "Start with the right questions."}</h2></div>
          <div><p className={styles.body}>{copy.brief}</p><ul className={styles.priorities}>{copy.priorities.map((priority, index) => <li key={index}><span aria-hidden="true">0{index + 1}</span>{priority}</li>)}</ul></div>
        </section>

        <section className={styles.drawingSection} aria-labelledby="story-drawing">
          <div className={styles.sectionHeading}><p className={styles.kicker}>02 / {hindi ? "चित्र" : "On the drawing board"}</p><h2 id="story-drawing">{hindi ? "विचार को जगह दें।" : "Give the idea a footprint."}</h2></div>
          <figure className={styles.planFigure}><PlanDrawing variant={story.variant} hindi={hindi} /><figcaption>{copy.drawing}</figcaption></figure>
        </section>

        <section className={styles.stageSection} aria-labelledby="story-build">
          <div className={styles.sectionHeading}><p className={styles.kicker}>03 / {hindi ? "निर्माण का क्रम" : "A considered sequence"}</p><h2 id="story-build">{hindi ? "रेखा से रूप तक।" : "From line to form."}</h2><p className={styles.body}>{hindi ? "किसी चरण को चुनकर संकल्पना देखें। यह वास्तविक निर्माण का रिकॉर्ड नहीं है।" : "Choose a stage to explore the concept. This schematic is not a record of actual construction."}</p></div>
          <div className={styles.stageControls} role="group" aria-label={hindi ? "संकल्पना का चरण चुनें" : "Choose a concept stage"}>
            {copy.stages.map((entry, index) => <button key={index} type="button" aria-pressed={index === stage} aria-controls="story-stage-panel" onClick={() => setStage(index)}><span aria-hidden="true">0{index + 1}</span>{entry.title}<span className={styles.stageArrow} aria-hidden="true">↗</span></button>)}
          </div>
          <div className={styles.stagePanel} id="story-stage-panel">
            <div className={styles.buildCanvas}><span className={styles.canvasNotation}>{hindi ? "संकल्पना / त्रि-आयामी रेखाचित्र" : "CONCEPT / AXONOMETRIC"}</span><BuildDrawing stage={stage} variant={story.variant} /><span className={styles.canvasScale}>{hindi ? "मापानुसार नहीं" : "NOT TO SCALE"}</span></div>
            <div className={styles.stageCopy} aria-live="polite" aria-atomic="true"><p className={styles.kicker}>{hindi ? "अध्ययन का चरण" : "Study stage"} / 0{stage + 1}</p><h3>{currentStage.title}</h3><p className={styles.body}>{currentStage.body}</p><p className={styles.stageDetail}>{currentStage.detail}</p></div>
          </div>
        </section>

        <section className={styles.materialSection} aria-labelledby="story-materials">
          <div className={styles.sectionHeading}><p className={styles.kicker}>04 / {hindi ? "सामग्री" : "Material decisions"}</p><h2 id="story-materials">{hindi ? "हर सतह का एक कारण।" : "Every surface has a reason."}</h2></div>
          <div className={styles.materialGrid}>{copy.materials.map((material, index) => <article key={index} className={styles.materialCard}><div aria-hidden="true" className={`${styles.swatch} ${styles[story.materialTones[index]]}`}><span>0{index + 1}</span></div><h3>{material.name}</h3><p>{material.reason}</p></article>)}</div>
        </section>

        <section id="contact" className={styles.conclusion} aria-labelledby="story-direction"><p className={styles.kicker}>05 / {hindi ? "प्रस्तावित दिशा" : "The proposed direction"}</p><h2 id="story-direction">{hindi ? "एक स्पष्ट अगला कदम।" : "A clear next step."}</h2><p className={styles.body}>{copy.conclusion}</p><InquiryLink service={story.service} className="button button-primary">{hindi ? "अपनी परियोजना की योजना बनाएँ" : "Plan a project like this"}<span aria-hidden="true">↗</span></InquiryLink><a className={styles.email} href={`mailto:${siteConfig.contact.email}`}>{hindi ? "या सीधे ईमेल करें" : "Or email directly"} ↗</a></section>

        <nav className={styles.nextStudy} aria-label={hindi ? "अन्य संकल्पना अध्ययन" : "More concept studies"}><Link href="/#projects">← {hindi ? "सभी अध्ययन" : "All studies"}</Link><Link href={`/projects/${nextStory.slug}/`}><span>{hindi ? "अगला अध्ययन" : "Next study"}</span><strong>{nextStory.title[language]} ↗</strong></Link></nav>
      </main>
      <footer className={styles.footer}><p>{brand.fullName}</p><p>{hindi ? "उदाहरणात्मक डिज़ाइन अध्ययन · निर्माण हेतु चित्र नहीं" : "Illustrative design study · Not a construction document"}</p></footer>
    </div>
  );
}
