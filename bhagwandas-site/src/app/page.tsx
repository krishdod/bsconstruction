import Image from "next/image";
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
import ExperienceMotion from "@/components/ExperienceMotion";
import PrinciplesMarquee from "@/components/PrinciplesMarquee";
import CinematicScroll from "@/components/CinematicScroll";
import CinematicProcess from "@/components/CinematicProcess";
import SignatureStructure from "@/components/SignatureStructure";
import ConstructionLens from "@/components/ConstructionLens";
import serviceStyles from "./services.module.css";

const services = [
  { service: "General construction" as const, number: "01", title: "General contracting", description: "Careful coordination of the people, materials and work that bring your building plans to life." },
  { service: "Construction management" as const, number: "02", title: "Construction management", description: "A clear plan, practical scheduling and communication throughout the construction process." },
  { service: "Interior finishing" as const, number: "03", title: "Interior finishing", description: "Attention to the details, materials and finishes that make a space feel complete." },
];

export default async function Home() {
  const content = await getSiteContent();
  const brand = brandFor("en");
  const copy = copyFor("en");
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <ExperienceMotion />
      <CinematicScroll />
      <main lang="en" id="main-content" tabIndex={-1}>
        <div id="home" className="hero-sequence">
        <section className="hero" aria-labelledby="hero-title">
          <HeroVideo />
          <div className="hero-shade" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-crosshair hero-crosshair-one" aria-hidden="true" />
          <div className="hero-crosshair hero-crosshair-two" aria-hidden="true" />
          <HeroCopy signature={<div className="hero-signature" aria-hidden="true"><svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="76" /><circle cx="90" cy="90" r="60" strokeDasharray="2 8" /><path d="M90 0v180M0 90h180M47 127V68l43-25 43 25v59H47Z" /><path d="m47 68 43 24 43-24M90 92v35M67 80v47M113 80v47" /></svg><span>Precision.<br />Purpose.<br />Progress.</span></div>} />
        </section>
        </div>

        <PrinciplesMarquee />

        <section id="solutions" className="section section-light" aria-labelledby="solutions-title">
          <div className="page-width">
            <div className="split-layout">
              <div>
                <p className="eyebrow" data-reveal><span className="section-index">01 /</span> Our story &amp; solutions</p>
                <h2 id="solutions-title" data-reveal>Quality is our standard.<br /><span className="text-muted">In everything we build.</span></h2>
                <p className="section-copy" data-reveal>{copy.story}</p>
              </div>
              <ConstructionLens />
            </div>
            <div className={serviceStyles.register}>
              <div className={serviceStyles.registerHeading} aria-hidden="true"><span>Our capabilities</span><span>From plan to finishing detail</span></div>
              {services.map((service) => (
                <article key={service.number} data-reveal="card">
                  <InquiryLink service={service.service} className={serviceStyles.row} aria-label={`Discuss ${service.title.toLowerCase()}`}>
                    <span className={serviceStyles.number} aria-hidden="true">{service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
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
              <div><p className="eyebrow" data-reveal><span className="section-index">03 /</span> Construction in focus</p><h2 id="projects-title" data-reveal>The work behind<br /><span className="text-muted">every building.</span></h2></div>
              <p className="section-copy" data-reveal>{siteConfig.mode === "demo" ? "Visual studies in construction, materials and interior finishing. A closer look at how buildings take shape." : "A closer look at our projects, their scope and the work that brings each building to life."}</p>
            </div>
            <div className="project-grid cinematic-gallery">
              {content.projects.map((item, index) => (
                <div className="project-scene" key={`${index}-${item.title}`}>
                <div className="project-marker" aria-hidden="true" />
                <figure className="project-card" data-project-scene>
                  <div className="project-surface">
                  <Image src={imageSource(item.image)} placeholder="blur" blurDataURL={imageBlur(item.image)} alt={item.alt} fill sizes="(max-width: 899px) 100vw, (max-height: 719px) 33vw, (hover: none) 33vw, (pointer: coarse) 33vw, (min-width: 1400px) 1280px, calc(100vw - 96px)" style={{ objectPosition: item.position }} />
                  <div className="project-shade" />
                  <span className="project-frame-number" aria-hidden="true">0{index + 1}<span> / {String(content.projects.length).padStart(2, "0")}</span></span>
                  <span className="project-study-label" aria-hidden="true">{item.isConcept !== false ? "Visual study" : "Project"}</span>
                  <figcaption><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><span className="project-caption-line" aria-hidden="true" />
                    <div className="project-specification"><p>{item.isConcept !== false ? "Sample specification / illustrative imagery" : "Project specification"}</p><dl>
                      {item.spec?.location && <div><dt>Location</dt><dd>{item.spec.location}</dd></div>}
                      <div><dt>Scope</dt><dd>{item.spec?.scope || item.label}</dd></div>
                      {item.spec?.scale && <div><dt>Scale</dt><dd>{item.spec.scale}</dd></div>}
                      {(item.spec?.status || item.isConcept !== false) && <div><dt>Status</dt><dd>{item.spec?.status || "Illustrative study"}</dd></div>}
                    </dl></div>
                  </figcaption>
                  </div>
                </figure>
                </div>
              ))}
            </div>
            <InquiryLink className="text-link">Have something in mind? Let&apos;s talk about it <span aria-hidden="true">↗</span></InquiryLink>
          </div>
        </section>

        <section id="about-us" className="section section-cream" aria-labelledby="about-title">
          <div className="page-width split-layout">
            <div>
              <p className="eyebrow" data-reveal><span className="section-index">04 /</span> Who we are</p>
              <h2 id="about-title" data-reveal>Built on experience.<br /><span className="text-muted">Focused on people.</span></h2>
              <p className="section-copy" data-reveal>{copy.about}</p>
              <div className="values-grid">
                <div data-reveal="card"><h3>Quality</h3><p>Careful material selection and attention to detail.</p></div>
                <div data-reveal="card"><h3>Safety</h3><p>Care for the people and work on site.</p></div>
                <div data-reveal="card"><h3>Integrity</h3><p>Open conversations about scope and expectations.</p></div>
                <div data-reveal="card"><h3>Commitment</h3><p>A practical, considered approach to every stage.</p></div>
              </div>
              <div className="about-actions"><InquiryLink className="text-link">Get to know us <span aria-hidden="true">↗</span></InquiryLink><BrochureLink /></div>
            </div>
            <div className="section-image about-image" data-reveal="image">
              <Image src={imageSource("/about-2.webp")} placeholder="blur" alt="Two construction professionals working together on site" fill sizes="(max-width: 899px) 100vw, 50vw" data-parallax />
              <div className="experience-note"><span>Since</span><strong>{brand.establishedYear}</strong></div>
            </div>
          </div>
        </section>

        <SignatureStructure />

        <section id="contact" className="section section-dark" aria-labelledby="contact-title">
          <div className="page-width contact-layout">
            <div>
              <p className="eyebrow" data-reveal><span className="section-index">05 /</span> Start a conversation</p>
              <h2 id="contact-title" data-reveal>Let&apos;s build<br /><span className="text-accent">tomorrow.</span></h2>
              <p className="section-copy" data-reveal>Tell us what you have in mind. Share your project details and we can discuss the next steps.</p>
              <p className="contact-note">Start with a short brief. Choose your service and share the details that matter.</p>
            </div>
            <BusinessContact />
          </div>
        </section>
      </main>
      <footer className="footer" lang="en">
        <div className="page-width footer-inner"><p>© <CopyrightYear /> {brand.fullName}</p>{siteConfig.credits.showDeveloperCredit && <a className="developer-credit" href={siteConfig.credits.developerUrl} target="_blank" rel="noopener noreferrer">{siteConfig.mode === "demo" ? "Concept & code by" : "Designed & built by"} {siteConfig.credits.developerName} <span aria-hidden="true">↗</span></a>}<a href="#home">Back to top <span aria-hidden="true">↑</span></a></div>
      </footer>
    </>
  );
}
