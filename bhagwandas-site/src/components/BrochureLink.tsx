"use client";

import { siteConfig } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";

export default function BrochureLink({ className = "text-link" }: { className?: string }) {
  const { language } = useSiteSettings();
  return <a className={className} href={siteConfig.contact.brochurePdfUrl} download="company-profile.pdf" lang={language}>
    <span>{language === "hi" ? "कंपनी प्रोफाइल (PDF) डाउनलोड करें" : "Download Company Profile (PDF)"}{siteConfig.contact.brochureIsSample && <small className="brochure-sample">{language === "hi" ? "नमूना प्रोफाइल" : "Sample profile"}</small>}</span><span aria-hidden="true">↓</span>
  </a>;
}
