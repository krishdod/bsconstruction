import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import HeroVideo from "@/components/HeroVideo";
import HeroCopy from "@/components/HeroCopy";
import { getSiteContent } from "@/lib/siteContent";
import { imageSource, imageBlur } from "@/lib/imagery";
import InquiryLink from "@/components/InquiryLink";
import BusinessContact from "@/components/BusinessContact";
import BrochureLink from "@/components/BrochureLink";
import { siteConfig, brandFor, copyFor } from "@/config/site.config";
import CopyrightYear from "@/components/CopyrightYear";
import HomeMotion from "@/components/HomeMotion";
import PrinciplesMarquee from "@/components/PrinciplesMarquee";
import CinematicProcess from "@/components/CinematicProcess";
import SignatureStructure from "@/components/SignatureStructure";
import ConstructionLens from "@/components/ConstructionLens";
import Localized from "@/components/Localized";
import MaterialLibrary from "@/components/MaterialLibrary";
import { getProjectStoryHref } from "@/lib/projectStories";
import type { ProjectStudy } from "@/lib/siteContent";
import serviceStyles from "./services.module.css";

const services = [
  { service: "General construction" as const, number: "01", title: "General contracting", titleHi: "जनरल कॉन्ट्रैक्टिंग", description: "Careful coordination of the people, materials and work that bring your building plans to life.", descriptionHi: "आपके भवन की योजना को साकार करने के लिए टीम, सामग्री और काम के बीच सावधानी से तालमेल।" },
  { service: "Construction management" as const, number: "02", title: "Construction management", titleHi: "निर्माण प्रबंधन", description: "A clear plan, practical scheduling and communication throughout the construction process.", descriptionHi: "निर्माण के हर चरण में स्पष्ट योजना, व्यावहारिक समय-सारणी और नियमित संवाद।" },
  { service: "Interior finishing" as const, number: "03", title: "Interior finishing", titleHi: "इंटीरियर फिनिशिंग", description: "Attention to the details, materials and finishes that make a space feel complete.", descriptionHi: "जगह को पूर्ण बनाने वाली सामग्री, फिनिश और हर छोटी बारीकी पर ध्यान।" },
];

// Only bundled illustrative copy is translated here. Custom CMS copy keeps its
// original language until the owner supplies an approved translation.
const projectHindi: Record<string, string> = {
  "From the ground up": "नींव से शुरुआत",
  "Every line matters": "हर रेखा मायने रखती है",
  "Spaces, considered.": "सोच-समझकर बने स्थान।",
  "Construction": "निर्माण",
  "Material & structure": "सामग्री और संरचना",
  "Interior finishing": "इंटीरियर फिनिशिंग",
  "Ahmedabad, GJ (Sample)": "अहमदाबाद, गुजरात (नमूना)",
  "Surat, GJ (Sample)": "सूरत, गुजरात (नमूना)",
  "Vadodara, GJ (Sample)": "वडोदरा, गुजरात (नमूना)",
  "Structure & shell": "ढाँचा और बाहरी संरचना",
  "Material & detailing": "सामग्री और बारीकी",
  "12,500 sq. ft. (Sample)": "12,500 वर्ग फुट (नमूना)",
  "8,000 sq. ft. (Sample)": "8,000 वर्ग फुट (नमूना)",
  "2,400 sq. ft. (Sample)": "2,400 वर्ग फुट (नमूना)",
  "Illustrative study": "उदाहरणात्मक अध्ययन",
};

function ProjectStoryLink({ item }: { item: ProjectStudy }) {
  const href = getProjectStoryHref(item);
  if (!href) return null;
  return <Link className="project-story-link" href={href} prefetch={false}>
    <span className="project-story-action"><Localized en="Explore the study" hi="अध्ययन देखें" /><span aria-hidden="true">↗</span></span>
    <span className="project-story-title"><Localized en={item.title} hi={projectHindi[item.title]} /></span>
  </Link>;
}

export default async function Home() {
  const content = await getSiteContent();
  const brand = brandFor("en");
  const copy = copyFor("en");
  const hindiCopy = copyFor("hi");
  return (
    <>
      <a href="#main-content" className="skip-link"><Localized en="Skip to content" hi="मुख्य सामग्री पर जाएँ" /></a>
      <SiteHeader />
      <HomeMotion />
      <main lang="en" id="main-content" tabIndex={-1}>
        <div id="home" className="hero-sequence">
        <section className="hero" aria-labelledby="hero-title">
          <HeroVideo />
          <div className="hero-shade" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-crosshair hero-crosshair-one" aria-hidden="true" />
          <div className="hero-crosshair hero-crosshair-two" aria-hidden="true" />
          <HeroCopy signature={<div className="hero-signature" aria-hidden="true"><svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="76" /><circle cx="90" cy="90" r="60" strokeDasharray="2 8" /><path d="M90 0v180M0 90h180M47 127V68l43-25 43 25v59H47Z" /><path d="m47 68 43 24 43-24M90 92v35M67 80v47M113 80v47" /></svg><Localized en={<>Precision.<br />Purpose.<br />Progress.</>} hi={<>सटीकता।<br />उद्देश्य।<br />प्रगति।</>} /></div>} />
        </section>
        </div>

        <PrinciplesMarquee />

        <section id="solutions" className="section section-light" aria-labelledby="solutions-title">
          <div className="page-width">
            <div className="split-layout">
              <div>
                <p className="eyebrow" data-reveal><span className="section-index">01 /</span> <Localized en="Our story & solutions" hi="हमारी कहानी और सेवाएँ" /></p>
                <h2 id="solutions-title" data-reveal><Localized en={<>Quality is our standard.<br /><span className="text-muted">In everything we build.</span></>} hi={<>गुणवत्ता हमारा मानक है।<br /><span className="text-muted">हर निर्माण में।</span></>} /></h2>
                <p className="section-copy" data-reveal><Localized en={copy.story} hi={hindiCopy.story} /></p>
              </div>
              <ConstructionLens />
            </div>
            <div className={serviceStyles.register}>
              <div className={serviceStyles.registerHeading} aria-hidden="true"><span><Localized en="Our capabilities" hi="हमारी विशेषज्ञता" /></span><span><Localized en="From plan to finishing detail" hi="योजना से अंतिम बारीकी तक" /></span></div>
              {services.map((service) => (
                <article key={service.number} data-reveal="card">
                  <InquiryLink service={service.service} className={serviceStyles.row}>
                    <span className={serviceStyles.number} aria-hidden="true">{service.number}</span>
                    <h3><Localized en={service.title} hi={service.titleHi} /></h3>
                    <p><Localized en={service.description} hi={service.descriptionHi} /></p>
                    <span className={serviceStyles.arrow} aria-hidden="true">↗</span>
                  </InquiryLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CinematicProcess chapters={content.process} />

        <section id="projects" className="section section-light" aria-labelledby="projects-title">
          <div className="page-width">
            <div className="section-heading">
              <div><p className="eyebrow" data-reveal><span className="section-index">03 /</span> <Localized en="Construction in focus" hi="निर्माण पर एक नज़र" /></p><h2 id="projects-title" data-reveal><Localized en={<>The work behind<br /><span className="text-muted">every building.</span></>} hi={<>हर इमारत के पीछे<br /><span className="text-muted">मेहनत और हुनर।</span></>} /></h2></div>
              <p className="section-copy" data-reveal><Localized en={siteConfig.mode === "demo" ? "Visual studies in construction, materials and interior finishing. A closer look at how buildings take shape." : "A closer look at our projects, their scope and the work that brings each building to life."} hi={siteConfig.mode === "demo" ? "निर्माण, सामग्री और इंटीरियर फिनिशिंग के दृश्य अध्ययन। जानिए इमारतें किस तरह आकार लेती हैं।" : "हमारे प्रोजेक्ट, उनके दायरे और हर इमारत को साकार करने वाले काम को करीब से जानिए।"} /></p>
            </div>
            <div className="project-grid cinematic-gallery">
              {content.projects.map((item, index) => (
                <div className="project-scene" key={`${index}-${item.title}`}>
                <div className="project-marker" aria-hidden="true" />
                <figure className="project-card" data-project-scene>
                  <div className="project-surface">
                  <Image src={imageSource(item.image)} placeholder="blur" blurDataURL={imageBlur(item.image)} alt={item.alt} lang="en" fill sizes="(max-width: 899px) 100vw, (max-height: 719px) 33vw, (hover: none) 33vw, (pointer: coarse) 33vw, (min-width: 1400px) 1280px, calc(100vw - 96px)" style={{ objectPosition: item.position }} />
                  <div className="project-shade" />
                  <span className="project-frame-number" aria-hidden="true">0{index + 1}<span> / {String(content.projects.length).padStart(2, "0")}</span></span>
                  <span className="project-study-label" aria-hidden="true"><Localized en={item.isConcept !== false ? "Visual study" : "Project"} hi={item.isConcept !== false ? "दृश्य अध्ययन" : "प्रोजेक्ट"} /></span>
                  <figcaption><p className="eyebrow"><Localized en={item.label} hi={projectHindi[item.label]} /></p><h3><Localized en={item.title} hi={projectHindi[item.title]} /></h3><span className="project-caption-line" aria-hidden="true" />
                    <div className="project-specification"><p><Localized en={item.isConcept !== false ? "Sample specification / illustrative imagery" : "Project specification"} hi={item.isConcept !== false ? "नमूना विवरण / उदाहरणात्मक तस्वीरें" : "प्रोजेक्ट का विवरण"} /></p><dl>
                      {item.spec?.location && <div><dt><Localized en="Location" hi="स्थान" /></dt><dd><Localized en={item.spec.location} hi={projectHindi[item.spec.location]} /></dd></div>}
                      <div><dt><Localized en="Scope" hi="काम का दायरा" /></dt><dd><Localized en={item.spec?.scope || item.label} hi={projectHindi[item.spec?.scope || item.label]} /></dd></div>
                      {item.spec?.scale && <div><dt><Localized en="Scale" hi="क्षेत्रफल" /></dt><dd><Localized en={item.spec.scale} hi={projectHindi[item.spec.scale]} /></dd></div>}
                      {(item.spec?.status || item.isConcept !== false) && <div><dt><Localized en="Status" hi="स्थिति" /></dt><dd><Localized en={item.spec?.status || "Illustrative study"} hi={projectHindi[item.spec?.status || "Illustrative study"]} /></dd></div>}
                    </dl></div>
                  </figcaption>
                  <ProjectStoryLink item={item} />
                  </div>
                </figure>
                </div>
              ))}
            </div>
            <InquiryLink className="text-link"><Localized en="Have something in mind? Let's talk about it" hi="कोई योजना है? आइए बात करें" /> <span aria-hidden="true">↗</span></InquiryLink>
          </div>
        </section>

        <MaterialLibrary />

        <section id="about-us" className="section section-cream" aria-labelledby="about-title">
          <div className="page-width split-layout">
            <div>
              <p className="eyebrow" data-reveal><span className="section-index">04 /</span> <Localized en="Who we are" hi="हमारे बारे में" /></p>
              <h2 id="about-title" data-reveal><Localized en={<>Built on experience.<br /><span className="text-muted">Focused on people.</span></>} hi={<>अनुभव हमारी नींव है।<br /><span className="text-muted">लोग हमारी प्राथमिकता।</span></>} /></h2>
              <p className="section-copy" data-reveal><Localized en={copy.about} hi={hindiCopy.about} /></p>
              <div className="values-grid">
                <div data-reveal="card"><h3><Localized en="Quality" hi="गुणवत्ता" /></h3><p><Localized en="Careful material selection and attention to detail." hi="सामग्री का सावधानी से चयन और हर बारीकी पर ध्यान।" /></p></div>
                <div data-reveal="card"><h3><Localized en="Safety" hi="सुरक्षा" /></h3><p><Localized en="Care for the people and work on site." hi="निर्माण स्थल पर लोगों और काम की सुरक्षा का ध्यान।" /></p></div>
                <div data-reveal="card"><h3><Localized en="Integrity" hi="ईमानदारी" /></h3><p><Localized en="Open conversations about scope and expectations." hi="काम के दायरे और अपेक्षाओं पर खुलकर बातचीत।" /></p></div>
                <div data-reveal="card"><h3><Localized en="Commitment" hi="प्रतिबद्धता" /></h3><p><Localized en="A practical, considered approach to every stage." hi="हर चरण में व्यावहारिक और सोच-समझकर लिया गया निर्णय।" /></p></div>
              </div>
              <div className="about-actions"><InquiryLink className="text-link"><Localized en="Get to know us" hi="हमसे परिचय करें" /> <span aria-hidden="true">↗</span></InquiryLink><BrochureLink /></div>
            </div>
            <div className="section-image about-image" data-reveal="image">
              <Image src={imageSource("/about-2.webp")} placeholder="blur" alt="Two construction professionals working together on site" lang="en" fill sizes="(max-width: 899px) 100vw, 50vw" data-parallax />
              <div className="experience-note"><span><Localized en="Since" hi="स्थापना वर्ष" /></span><strong>{brand.establishedYear}</strong></div>
            </div>
          </div>
        </section>

        <SignatureStructure />

        <section id="contact" className="section section-dark" aria-labelledby="contact-title">
          <div className="page-width contact-layout">
            <div>
              <p className="eyebrow" data-reveal><span className="section-index">05 /</span> <Localized en="Start a conversation" hi="बातचीत की शुरुआत करें" /></p>
              <h2 id="contact-title" data-reveal><Localized en={<>Let&apos;s build<br /><span className="text-accent">tomorrow.</span></>} hi={<>आइए मिलकर बनाएँ<br /><span className="text-accent">आने वाला कल।</span></>} /></h2>
              <p className="section-copy" data-reveal><Localized en="Tell us what you have in mind. Share your project details and we can discuss the next steps." hi="अपनी योजना और प्रोजेक्ट का विवरण साझा करें। हम मिलकर अगले कदम तय कर सकते हैं।" /></p>
              <p className="contact-note"><Localized en="Start with a short brief. Choose your service and share the details that matter." hi="संक्षिप्त जानकारी से शुरुआत करें। सेवा चुनें और ज़रूरी विवरण साझा करें।" /></p>
            </div>
            <BusinessContact />
          </div>
        </section>
      </main>
      <footer className="footer" lang="en">
        <div className="page-width footer-inner"><p>© <CopyrightYear /> <Localized en={brand.fullName} hi={brandFor("hi").fullName} /></p>{siteConfig.credits.showDeveloperCredit && <a className="developer-credit" href={siteConfig.credits.developerUrl} target="_blank" rel="noopener noreferrer"><Localized en={siteConfig.mode === "demo" ? "Concept & code by" : "Designed & built by"} hi={siteConfig.mode === "demo" ? "परिकल्पना और कोड:" : "डिज़ाइन और निर्माण:"} /> {siteConfig.credits.developerName} <span aria-hidden="true">↗</span></a>}<a href="#home"><Localized en="Back to top" hi="ऊपर जाएँ" /> <span aria-hidden="true">↑</span></a></div>
      </footer>
    </>
  );
}
