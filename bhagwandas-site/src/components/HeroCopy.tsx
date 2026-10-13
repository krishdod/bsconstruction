"use client";

import type { ReactNode } from "react";
import { useSiteSettings } from "./SiteSettings";
import MobileBlueprint from "./MobileBlueprint";
import styles from "./HeroCopy.module.css";

export default function HeroCopy({ signature, children }: { signature?: ReactNode; children?: ReactNode }) {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  return (
    <div className={`hero-content page-width${hindi ? ` ${styles.hindi}` : ""}`} lang={language}>
      <MobileBlueprint />
      {children}
      <p className="eyebrow hero-eyebrow"><span className="status-dot" aria-hidden="true" />{hindi ? "भगवानदास एंड सन्स कंस्ट्रक्शन" : "Bhagwandas & Sons Construction"}</p>
      <h1 id="hero-title"><span className="hero-line"><span>{hindi ? "निर्माण में" : "Experts"}</span></span><span className="hero-line"><span>{hindi ? <><em>1997</em> से अनुभव।</> : <>since <em>1997.</em></>}</span></span></h1>
      <div className="hero-bottom">
        <div>
          <p className="hero-description">{hindi ? "निर्माण प्रबंधन, जनरल कॉन्ट्रैक्टिंग और हर काम को बेहतर ढंग से करने की प्रतिबद्धता।" : "Construction management, general contracting and a commitment to doing things well."}</p>
          <a className="button button-primary" href="#contact">{hindi ? "अपने प्रोजेक्ट पर बात करें" : "Discuss your project"} <span aria-hidden="true">↗</span></a>
        </div>
        {signature}
        <a className="scroll-link" href="#solutions">{hindi ? "और जानने के लिए स्क्रॉल करें" : "Scroll to explore"} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  );
}
