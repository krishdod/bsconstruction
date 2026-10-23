"use client";

import { brandFor, copyFor } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";
import InquiryLink from "./InquiryLink";
import MobileBlueprint from "./MobileBlueprint";
import styles from "./HeroCopy.module.css";

export default function HeroCopy() {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const brand = brandFor(language);
  return (
    <div className={`hero-content page-width ${styles.composition}${hindi ? ` ${styles.hindi}` : ""}`} lang={language}>
      <MobileBlueprint />
      <p className={`eyebrow hero-eyebrow ${styles.identity}`}><span className="status-dot" aria-hidden="true" />{brand.fullName}</p>
      <h1 id="hero-title"><span className="hero-line"><span>{hindi ? "सोच से।" : "Vision."}</span></span><span className="hero-line"><span><em>{hindi ? "साकार तक।" : "Made real."}</em></span></span></h1>
      <p className={styles.foundation}><span>{hindi ? `${brand.establishedYear} से` : `Since ${brand.establishedYear}`}</span><i aria-hidden="true" /><span>{hindi ? "हर बारीकी में उद्देश्य।" : "Intention in every detail."}</span></p>
      <div className="hero-bottom">
        <div>
          <p className="hero-description">{copyFor(language).heroDescription}</p>
          <InquiryLink className="button button-primary">{hindi ? "अपने प्रोजेक्ट पर बात करें" : "Discuss your project"} <span aria-hidden="true">↗</span></InquiryLink>
        </div>
        <a className={`scroll-link ${styles.studyLink}`} href="#daylight-study"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>{hindi ? "रोशनी के साथ खेलें" : "Play with light"}<span aria-hidden="true">↗</span></a>
      </div>
      <div className={styles.sheetNotation} aria-hidden="true"><span>B+S / {hindi ? "निर्माण अध्ययन" : "Construction fieldnotes"}</span><span>{hindi ? "सोच · तरीका · सामग्री" : "Vision · Method · Material"}</span><span>01 — 03</span></div>
    </div>
  );
}
