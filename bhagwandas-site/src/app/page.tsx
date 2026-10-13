import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import HeroVideo from "@/components/HeroVideo";
import ContactForm from "@/components/ContactForm";
import CopyrightYear from "@/components/CopyrightYear";
import ExperienceMotion from "@/components/ExperienceMotion";
import PrinciplesMarquee from "@/components/PrinciplesMarquee";
import CinematicScroll from "@/components/CinematicScroll";
import CinematicProcess from "@/components/CinematicProcess";
import SignatureStructure from "@/components/SignatureStructure";
import ConstructionLens from "@/components/ConstructionLens";
import serviceStyles from "./services.module.css";

const services = [
  { number: "01", title: "General contracting", description: "Careful coordination of the people, materials and work that bring your building plans to life." },
  { number: "02", title: "Construction management", description: "A clear plan, practical scheduling and communication throughout the construction process." },
  { number: "03", title: "Interior finishing", description: "Attention to the details, materials and finishes that make a space feel complete." },
];

// Visual studies of construction and materials, without completed-project claims.
const gallery = [
  { title: "From the ground up", label: "Construction", image: "/imagery/structural-construction.webp", alt: "Crane hook above concrete columns, steel reinforcement and formwork on an active construction site", position: "50% 48%" },
  { title: "Every line matters", label: "Material & structure", image: "/imagery/concrete-detail.webp", alt: "Sunlight tracing the edges of a sculptural concrete stair and exposed concrete walls", position: "58% 50%" },
  { title: "Spaces, considered.", label: "Interior finishing", image: "/imagery/warm-interior.webp", alt: "Warm timber-lined interior with a pale sofa, dining table and carefully arranged lighting", position: "50% 57%" },
];

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <ExperienceMotion />
      <CinematicScroll />
      <main id="main-content" tabIndex={-1}>
        <div id="home" className="hero-sequence">
        <section className="hero" aria-labelledby="hero-title">
          <HeroVideo />
          <div className="hero-shade" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-crosshair hero-crosshair-one" aria-hidden="true" />
          <div className="hero-crosshair hero-crosshair-two" aria-hidden="true" />
          <div className="hero-content page-width">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" aria-hidden="true" /> Bhagwandas &amp; Sons Construction</p>
            <h1 id="hero-title"><span className="hero-line"><span>Experts</span></span><span className="hero-line"><span>since <em>1997.</em></span></span></h1>
            <div className="hero-bottom">
              <div>
                <p className="hero-description">Construction management, general contracting and a commitment to doing things well.</p>
                <a className="button button-primary" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
              </div>
              <div className="hero-signature" aria-hidden="true"><svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="76" /><circle cx="90" cy="90" r="60" strokeDasharray="2 8" /><path d="M90 0v180M0 90h180M47 127V68l43-25 43 25v59H47Z" /><path d="m47 68 43 24 43-24M90 92v35M67 80v47M113 80v47" /></svg><span>Precision.<br />Purpose.<br />Progress.</span></div>
              <a className="scroll-link" href="#solutions">Scroll to explore <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        </div>

        <PrinciplesMarquee />

        <section id="solutions" className="section section-light" aria-labelledby="solutions-title">
          <div className="page-width">
            <div className="split-layout">
              <div>
                <p className="eyebrow" data-reveal><span className="section-index">01 /</span> Our story &amp; solutions</p>
                <h2 id="solutions-title" data-reveal>Quality is our standard.<br /><span className="text-muted">In everything we build.</span></h2>
                <p className="section-copy" data-reveal>Bhagwandas &amp; Sons began in 1997 with interior finishing. Today, our work brings together general contracting and construction management, with the same care for craftsmanship and detail.</p>
              </div>
              <ConstructionLens />
            </div>
            <div className={serviceStyles.register}>
              <div className={serviceStyles.registerHeading} aria-hidden="true"><span>Our capabilities</span><span>From plan to finishing detail</span></div>
              {services.map((service) => (
                <article key={service.number} data-reveal="card">
                  <a className={serviceStyles.row} href="#contact" aria-label={`Discuss ${service.title.toLowerCase()}`}>
                    <span className={serviceStyles.number} aria-hidden="true">{service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className={serviceStyles.arrow} aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CinematicProcess />

        <section id="projects" className="section section-light" aria-labelledby="projects-title">
          <div className="page-width">
            <div className="section-heading">
              <div><p className="eyebrow" data-reveal><span className="section-index">03 /</span> Construction in focus</p><h2 id="projects-title" data-reveal>The work behind<br /><span className="text-muted">every building.</span></h2></div>
              <p className="section-copy" data-reveal>Visual studies in construction, materials and interior finishing. A closer look at how buildings take shape.</p>
            </div>
            <div className="project-grid cinematic-gallery">
              {gallery.map((item, index) => (
                <div className="project-scene" key={item.title}>
                <div className="project-marker" aria-hidden="true" />
                <figure className="project-card" data-project-scene>
                  <div className="project-surface">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 899px) 100vw, (max-height: 719px) 33vw, (hover: none) 33vw, (pointer: coarse) 33vw, (min-width: 1400px) 1280px, calc(100vw - 96px)" style={{ objectPosition: item.position }} />
                  <div className="project-shade" />
                  <span className="project-frame-number" aria-hidden="true">0{index + 1}<span> / 03</span></span>
                  <span className="project-study-label" aria-hidden="true">Visual study</span>
                  <figcaption><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><span className="project-caption-line" aria-hidden="true" /></figcaption>
                  </div>
                </figure>
                </div>
              ))}
            </div>
            <a className="text-link" href="#contact">Have something in mind? Let&apos;s talk about it <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section id="about-us" className="section section-cream" aria-labelledby="about-title">
          <div className="page-width split-layout">
            <div>
              <p className="eyebrow" data-reveal><span className="section-index">04 /</span> Who we are</p>
              <h2 id="about-title" data-reveal>Built on experience.<br /><span className="text-muted">Focused on people.</span></h2>
              <p className="section-copy" data-reveal>At Bhagwandas &amp; Sons Construction, we believe a successful project depends on the relationship behind it. From the first conversation to the finishing details, our focus is on thoughtful work and clear communication.</p>
              <div className="values-grid">
                <div data-reveal="card"><h3>Quality</h3><p>Careful material selection and attention to detail.</p></div>
                <div data-reveal="card"><h3>Safety</h3><p>Care for the people and work on site.</p></div>
                <div data-reveal="card"><h3>Integrity</h3><p>Open conversations about scope and expectations.</p></div>
                <div data-reveal="card"><h3>Commitment</h3><p>A practical, considered approach to every stage.</p></div>
              </div>
              <a className="text-link" href="#contact">Get to know us <span aria-hidden="true">↗</span></a>
            </div>
            <div className="section-image about-image" data-reveal="image">
              <Image src="/about-2.webp" alt="Two construction professionals working together on site" fill sizes="(max-width: 899px) 100vw, 50vw" data-parallax />
              <div className="experience-note"><span>Since</span><strong>1997</strong></div>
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
              <a className="contact-email" href="mailto:krishdodiya0212@gmail.com">krishdodiya0212@gmail.com <span aria-hidden="true">↗</span></a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="page-width footer-inner"><p>© <CopyrightYear /> Bhagwandas &amp; Sons Construction</p><a href="#home">Back to top <span aria-hidden="true">↑</span></a></div>
      </footer>
    </>
  );
}
