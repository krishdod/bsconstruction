"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { imageBlur, imageSource } from "@/lib/imagery";
import InquiryLink from "./InquiryLink";
import { useSiteSettings } from "./SiteSettings";
import styles from "./ServicesRegister.module.css";

const capabilities = [
  {
    service: "General construction", code: "GC", image: "/imagery/structural-construction.webp", position: "50% 55%",
    en: { title: "General contracting", note: "From the ground up", statement: "A clear plan. A coordinated site.", description: "Careful coordination of the people, materials and work that bring your building plans to life.", focus: ["People", "Materials", "Site work"], alt: "Crane, concrete columns and reinforcement on a construction site" },
    hi: { title: "जनरल कॉन्ट्रैक्टिंग", note: "नींव से शुरुआत", statement: "स्पष्ट योजना। समन्वित निर्माण स्थल।", description: "आपके भवन की योजना को साकार करने के लिए टीम, सामग्री और काम के बीच सावधानी से तालमेल।", focus: ["टीम", "सामग्री", "स्थल पर काम"], alt: "निर्माण स्थल पर क्रेन, कंक्रीट के स्तंभ और स्टील का सुदृढीकरण" },
  },
  {
    service: "Construction management", code: "CM", image: "/imagery/drafting-plans.webp", position: "50% 55%",
    en: { title: "Construction management", note: "Every stage, considered", statement: "The details connect the whole.", description: "A clear plan, practical scheduling and communication throughout the construction process.", focus: ["Scope", "Schedule", "Communication"], alt: "Architectural plans being drawn beside a ruler and rolled drawings" },
    hi: { title: "निर्माण प्रबंधन", note: "हर चरण पर ध्यान", statement: "बारीकियाँ पूरे काम को जोड़ती हैं।", description: "निर्माण के हर चरण में स्पष्ट योजना, व्यावहारिक समय-सारणी और नियमित संवाद।", focus: ["काम का दायरा", "समय-सारणी", "संवाद"], alt: "रूलर और मुड़ी हुई ड्रॉइंग के पास तैयार की जा रही वास्तु योजना" },
  },
  {
    service: "Interior finishing", code: "IF", image: "/imagery/warm-interior.webp", position: "50% 55%",
    en: { title: "Interior finishing", note: "Down to the last detail", statement: "Where a space finds its character.", description: "Attention to the details, materials and finishes that make a space feel complete.", focus: ["Materials", "Joinery", "Finishes"], alt: "Warm timber-lined interior with carefully considered furniture and lighting" },
    hi: { title: "इंटीरियर फिनिशिंग", note: "अंतिम बारीकी तक", statement: "यहीं से जगह को पहचान मिलती है।", description: "जगह को पूर्ण बनाने वाली सामग्री, फिनिश और हर छोटी बारीकी पर ध्यान।", focus: ["सामग्री", "जॉइनरी", "फिनिश"], alt: "लकड़ी से सजा गर्म रंगों वाला इंटीरियर, फर्नीचर और रोशनी के साथ" },
  },
] as const;

export default function ServicesRegister() {
  const { language } = useSiteSettings();
  const [selected, setSelected] = useState(0);
  const id = useId();
  const hindi = language === "hi";
  const capability = capabilities[selected];
  const copy = capability[language];

  return (
    <div className={styles.register} lang={language}>
      <div className={styles.heading}>
        <p>{hindi ? "हमारी विशेषज्ञता" : "Our capabilities"}</p>
        <span aria-hidden="true">B+S / 01-03</span>
      </div>
      <div className={styles.layout}>
        <div className={styles.index}>
          <p className={styles.instruction}>{hindi ? "काम का एक पहलू चुनें" : "Explore a side of the work"}<span aria-hidden="true">↘</span></p>
          <ol className={styles.list} aria-label={hindi ? "हमारी सेवाएँ" : "Our services"}>
            {capabilities.map((item, index) => (
              <li key={item.code} data-selected={selected === index}>
                <h3><button type="button" id={`${id}-service-${index}`} aria-pressed={selected === index} aria-controls={`${id}-preview`} onClick={() => setSelected(index)}>
                  <span className={styles.ordinal} aria-hidden="true">0{index + 1}</span>
                  <span className={styles.serviceName}>{item[language].title}<small>{item[language].note}</small></span>
                  <span className={styles.selectorIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
                </button></h3>
              </li>
            ))}
          </ol>
          <div className={styles.indexFooter} aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="25" /><path d="M40 0v80M0 40h80M17 17l46 46M17 63l46-46" /><circle cx="40" cy="40" r="4" /></svg><p>{hindi ? <>योजना से<br />अंतिम बारीकी तक।</> : <>From plan to<br />finishing detail.</>}</p><span>EST. 1997</span></div>
        </div>
        <div id={`${id}-preview`} className={styles.preview} role="region" aria-labelledby={`${id}-service-${selected}`}>
          <figure className={styles.drawingSheet}>
            <div className={styles.photo} key={capability.code}>
              <Image src={imageSource(capability.image)} alt={copy.alt} fill sizes="(max-width: 767px) calc(100vw - 40px), (min-width: 1400px) 580px, 45vw" placeholder="blur" blurDataURL={imageBlur(capability.image)} style={{ objectPosition: capability.position }} />
            </div>
            <div className={styles.photoShade} aria-hidden="true" />
            <div className={styles.sheetTop} aria-hidden="true"><span>B+S / {capability.code}-0{selected + 1}</span><svg viewBox="0 0 24 24" fill="none"><path d="M12 0v24M0 12h24" /><circle cx="12" cy="12" r="6" /></svg></div>
            <figcaption className={styles.sheetBottom}><span className={styles.sheetNumber} aria-hidden="true">0{selected + 1}</span><span className={styles.reference}>{hindi ? "दृश्य संदर्भ / उदाहरणात्मक तस्वीर" : "Visual reference / illustrative imagery"}</span></figcaption>
            <div className={styles.measure} aria-hidden="true"><span>0</span><i /><span>1</span><i /><span>2</span><i /><span>3</span></div>
          </figure>
          <div className={styles.detail}>
            <div aria-live="polite" aria-atomic="true"><p className={styles.statement}>{copy.statement}</p><p className={styles.description}>{copy.description}</p></div>
            <ul className={styles.focusList} aria-label={hindi ? "काम के मुख्य पहलू" : "Areas of focus"}>{copy.focus.map((item) => <li key={item}><span aria-hidden="true">+</span>{item}</li>)}</ul>
            <InquiryLink service={capability.service} className={styles.enquiry}>{hindi ? "इस काम पर बात करें" : "Discuss this work"}<span aria-hidden="true">↗</span></InquiryLink>
          </div>
        </div>
      </div>
    </div>
  );
}
