import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import HeroVideo from "@/components/HeroVideo";
import ContactForm from "@/components/ContactForm";
import CopyrightYear from "@/components/CopyrightYear";
import ExperienceMotion from "@/components/ExperienceMotion";
import PrinciplesMarquee from "@/components/PrinciplesMarquee";

const services = [
  { number: "01", title: "General contracting", description: "Careful coordination of the people, materials and work that bring your building plans to life." },
  { number: "02", title: "Construction management", description: "A clear plan, practical scheduling and communication throughout the construction process." },
  { number: "03", title: "Interior finishing", description: "Attention to the details, materials and finishes that make a space feel complete." },
];

// Describe the existing imagery rather than claiming unverified completed projects.
const gallery = [
  { title: "From the ground up", label: "Construction", image: "/hero-bg.webp", alt: "Tower cranes above a building under construction" },
  { title: "Every detail matters", label: "Site work", image: "/project-2.webp", alt: "Construction worker beside steel reinforcement" },
  { title: "Working together", label: "Coordination", image: "/about-2.webp", alt: "Construction professionals reviewing work on site" },
];

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <ExperienceMotion />
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-title">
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

        <PrinciplesMarquee />

        <section id="solutions" className="section section-light" aria-labelledby="solutions-title">
          <div className="page-width">
            <div className="split-layout">
              <div>
                <p className="eyebrow" data-reveal><span className="section-index">01 /</span> Our story &amp; solutions</p>
                <h2 id="solutions-title" data-reveal>Quality is our standard.<br /><span className="text-muted">In everything we build.</span></h2>
                <p className="section-copy" data-reveal>Bhagwandas &amp; Sons began in 1997 with interior finishing. Today, our work brings together general contracting and construction management, with the same care for craftsmanship and detail.</p>
              </div>
              <div className="section-image story-image" data-reveal="image">
                <Image src="/project-1.webp" alt="A building taking shape on a construction site" fill sizes="(max-width: 767px) 100vw, 50vw" data-parallax />
                <span className="image-caption">A vision. Taking shape.</span>
              </div>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number} data-reveal="card">
                  <span className="service-number">{service.number}</span>
                  <span className="service-arrow" aria-hidden="true">↗</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section section-dark" aria-labelledby="process-title">
          <div className="page-width split-layout">
            <div className="section-image" data-reveal="image">
              <Image src="/about-1.webp" alt="Construction team discussing plans together" fill sizes="(max-width: 767px) 100vw, 50vw" data-parallax />
            </div>
            <div>
              <p className="eyebrow" data-reveal><span className="section-index">02 /</span> Our client commitment</p>
              <h2 id="process-title" data-reveal>A good build starts with a <span className="text-accent">good conversation.</span></h2>
              <p className="section-copy" data-reveal>We take the time to understand your plans, keep communication clear and pay attention to the work at every stage.</p>
              <ol className="process-list">
                <li data-reveal="card"><span>01</span><div><h3>Understand your vision</h3><p>Talk through your needs, location and priorities.</p></div></li>
                <li data-reveal="card"><span>02</span><div><h3>Plan the work</h3><p>Align the scope, materials and schedule before work begins.</p></div></li>
                <li data-reveal="card"><span>03</span><div><h3>Build with care</h3><p>Coordinate the site and stay in touch as the work progresses.</p></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section id="projects" className="section section-light" aria-labelledby="projects-title">
          <div className="page-width">
            <div className="section-heading">
              <div><p className="eyebrow" data-reveal><span className="section-index">03 /</span> Construction in focus</p><h2 id="projects-title" data-reveal>The work behind<br /><span className="text-muted">every building.</span></h2></div>
              <p className="section-copy" data-reveal>Explore construction, site coordination and the details that bring a building together.</p>
            </div>
            <div className="project-grid">
              {gallery.map((item) => (
                <figure className="project-card" key={item.title} data-reveal="image">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 767px) 100vw, 33vw" />
                  <div className="project-shade" />
                  <a className="project-enquiry" href="#contact" aria-label={`Discuss ${item.label.toLowerCase()} with us`}><span aria-hidden="true">↗</span></a>
                  <figcaption><p className="eyebrow">{item.label}</p><h3>{item.title}</h3></figcaption>
                </figure>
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
              <Image src="/about-2.webp" alt="Two construction professionals working together on site" fill sizes="(max-width: 767px) 100vw, 50vw" data-parallax />
              <div className="experience-note"><span>Since</span><strong>1997</strong></div>
            </div>
          </div>
        </section>

        <section className="vision-section" aria-labelledby="vision-title">
          <div className="vision-orbit" aria-hidden="true" /><div className="page-width"><p className="eyebrow" data-reveal>Always looking ahead</p><h2 id="vision-title" data-reveal>Go beyond<br /><span>the expected.</span></h2><a href="#contact" className="button button-dark">Let&apos;s get started <span aria-hidden="true">↗</span></a></div>
        </section>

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
