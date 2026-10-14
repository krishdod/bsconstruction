"use client";

import { siteConfig } from "@/config/site.config";
import { useSiteSettings } from "./SiteSettings";
import InquiryLink from "./InquiryLink";
import BrochureLink from "./BrochureLink";
import styles from "./BusinessContact.module.css";

export default function BusinessContact() {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const contact = siteConfig.contact;
  const safePhone = contact.phone && /^\+?[\d\s()-]{7,30}$/.test(contact.phone) ? contact.phone : null;
  let maps: string | null = null;
  try { if (contact.googleMapsUrl && new URL(contact.googleMapsUrl).protocol === "https:") maps = contact.googleMapsUrl; } catch { /* An unset map is omitted. */ }
  const demo = siteConfig.mode === "demo";
  return <div className={styles.panel} lang={language}>
    <p className={styles.kicker}>{hindi ? "आपकी योजना / अगला कदम" : "Your vision / the next step"}</p>
    <h3>{hindi ? "एक बेहतर प्रोजेक्ट ब्रीफ।" : "A better brief. A clearer start."}</h3>
    <p className={styles.copy}>{hindi ? "काम का प्रकार, आकार और अपनी प्राथमिकताएं बताएं। एक ही जगह पर सभी ज़रूरी बातें साझा करें।" : "Choose the work you need, share the scale and tell us your priorities. Bring the important details into one conversation."}</p>
    <InquiryLink className="button button-primary">{hindi ? "प्रोजेक्ट की जानकारी दें" : "Plan your project"}<span aria-hidden="true">↗</span></InquiryLink>
    <BrochureLink className={`text-link ${styles.brochure}`} />
    <dl className={styles.details}>
      <div><dt>{hindi ? "ईमेल" : "Email"}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
      {(safePhone || demo) && <div><dt>{hindi ? "सीधा फ़ोन" : "Direct phone"}</dt><dd>{safePhone ? <a href={`tel:${safePhone.replace(/[\s()-]/g, "")}`}>{safePhone}</a> : <span className={styles.unset}>{hindi ? "अभी उपलब्ध नहीं" : "Not listed"}</span>}</dd></div>}
      {(contact.address || demo) && <div><dt>{hindi ? "कार्यालय" : "Office"}</dt><dd>{contact.address ?? <span className={styles.unset}>{hindi ? "पता नहीं दिया गया" : "Address not listed"}</span>}{contact.address && maps && <a className={styles.map} href={maps} target="_blank" rel="noopener noreferrer">{hindi ? "Google Maps पर देखें" : "View on Google Maps"} <span aria-hidden="true">↗</span></a>}</dd></div>}
      {(contact.businessHours || demo) && <div><dt>{hindi ? "कार्य समय" : "Business hours"}</dt><dd>{contact.businessHours ?? <span className={styles.unset}>{hindi ? "समय नहीं दिया गया" : "Hours not listed"}</span>}</dd></div>}
      {contact.registration && <div><dt>{hindi ? "पंजीकरण" : "Registration"}</dt><dd>{contact.registration}</dd></div>}
    </dl>
  </div>;
}
