"use client";

import type { ReactNode } from "react";
import { brandFor, copyFor } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";
import InquiryLink from "./InquiryLink";
import MobileBlueprint from "./MobileBlueprint";
import styles from "./HeroCopy.module.css";

export default function HeroCopy({ signature, children }: { signature?: ReactNode; children?: ReactNode }) {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const brand = brandFor(language);
  return (
    <div className={`hero-content page-width${hindi ? ` ${styles.hindi}` : ""}`} lang={language}>
      <MobileBlueprint />
      {children}
      <p className="eyebrow hero-eyebrow"><span className="status-dot" aria-hidden="true" />{brand.fullName}</p>
      <h1 id="hero-title"><span className="hero-line"><span>{hindi ? "निर्माण में" : "Experts"}</span></span><span className="hero-line"><span>{hindi ? <><em>{brand.establishedYear}</em> से अनुभव।</> : <>since <em>{brand.establishedYear}.</em></>}</span></span></h1>
      <div className="hero-bottom">
        <div>
          <p className="hero-description">{copyFor(language).heroDescription}</p>
          <InquiryLink className="button button-primary">{hindi ? "अपने प्रोजेक्ट पर बात करें" : "Discuss your project"} <span aria-hidden="true">↗</span></InquiryLink>
        </div>
        {signature}
        <a className="scroll-link" href="#solutions">{hindi ? "और जानने के लिए स्क्रॉल करें" : "Scroll to explore"} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  );
}
