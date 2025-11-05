"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import LoadingScreen from "@/components/LoadingScreen";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "Modern Office Complex", category: "Commercial", year: "2023" },
  { title: "Luxury Residential Tower", category: "Residential", year: "2023" },
  { title: "Healthcare Facility", category: "Healthcare", year: "2022" },
  { title: "Educational Campus", category: "Education", year: "2022" },
  { title: "Retail Plaza", category: "Retail", year: "2021" },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image scale + zoom on scroll
      gsap.to(".hero-image", {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Hero text parallax
      gsap.to(".hero-text", {
        y: 150,
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Split-screen sections with parallax
      gsap.utils.toArray<HTMLElement>(".split-section").forEach((section) => {
        const img = section.querySelector(".split-image") as HTMLElement;
        const content = section.querySelector(".split-content") as HTMLElement;

        if (img) {
          // Image zoom + fade in
          gsap.fromTo(
            img,
            { scale: 1.4, opacity: 0, rotationY: 5 },
            {
              scale: 1,
              opacity: 1,
              rotationY: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                end: "top 20%",
                scrub: 1.5,
              },
            }
          );

          // Image parallax
          gsap.to(img, {
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          });
        }

        if (content) {
          // Stagger text animations
          const heading = content.querySelector("h2");
          const subtitle = content.querySelector("h3");
          const paragraph = content.querySelector("p");

          gsap.fromTo(
            [subtitle, heading, paragraph],
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 65%",
                end: "top 25%",
                scrub: 1,
              },
            }
          );
        }
      });

      // Horizontal scroll for projects
      const projectsContainer = document.getElementById("projects-scroll");
      if (projectsContainer) {
        const cards = gsap.utils.toArray<HTMLElement>(".project-card");
        const scrollWidth = projectsContainer.scrollWidth - window.innerWidth;

        gsap.to(cards, {
          xPercent: -100 * (cards.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: "#projects-wrapper",
            pin: true,
            scrub: 1,
            end: () => `+=${scrollWidth}`,
          },
        });
      }

      // Parallax elements
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.2");
        gsap.to(el, {
          yPercent: speed * -50,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div
        ref={containerRef}
        className="bg-white text-zinc-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          {/* Combined glass morphism container */}
          <div className={`flex items-center justify-between transition-all duration-500 rounded-full ${
            scrolled 
              ? 'bg-white/20 backdrop-blur-xl shadow-lg border border-white/30 px-6 py-3 w-full' 
              : 'w-full'
          }`}>
            <Link 
              href="/" 
              className={`font-medium tracking-tight text-sm transition-all duration-500 ${
                scrolled ? 'text-zinc-900' : 'text-white drop-shadow-lg'
              }`}
            >
              Bhagwandas and son&apos;s Constructions
            </Link>
            
            {/* Desktop Navigation - visible only on hero */}
            <nav className={`hidden md:flex gap-8 text-sm font-medium transition-all duration-700 origin-right ${
              scrolled ? 'opacity-0 pointer-events-none scale-0 translate-x-32' : 'opacity-100 scale-100 translate-x-0'
            }`}>
              <a href="#home" className="text-white hover:text-[#F5A623] transition-colors drop-shadow-lg">HOME</a>
              <a href="#solutions" className="text-white hover:text-[#F5A623] transition-colors drop-shadow-lg">SOLUTIONS</a>
              <a href="#process" className="text-white hover:text-[#F5A623] transition-colors drop-shadow-lg">PROCESS</a>
              <a href="#projects" className="text-white hover:text-[#F5A623] transition-colors drop-shadow-lg">PROJECTS</a>
              <a href="#about" className="text-white hover:text-[#F5A623] transition-colors drop-shadow-lg">ABOUT US</a>
              <a href="#contact" className="text-white hover:text-[#F5A623] transition-colors drop-shadow-lg">CONTACT</a>
            </nav>

            {/* Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`text-sm font-medium px-6 py-2 border rounded-full transition-all duration-700 ${
                scrolled 
                  ? 'opacity-100 scale-100 text-zinc-900 border-zinc-300 hover:bg-white/30' 
                  : 'md:opacity-0 md:pointer-events-none md:scale-0 text-white border-white/30 hover:bg-white/10 drop-shadow-lg'
              }`}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Menu Overlay with Advanced Transitions */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-40 bg-zinc-900 origin-top"
              style={{ transformOrigin: "top" }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="fixed inset-0 z-40 flex items-center justify-center"
              onClick={() => setMenuOpen(false)}
            >
              <nav className="flex flex-col gap-8 text-center">
                {["Home", "Solutions", "Process", "Projects", "About us", "Contact"].map((item, i) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-5xl md:text-7xl font-semibold text-white hover:text-[#F5A623] transition-colors relative overflow-hidden group"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    onClick={() => setMenuOpen(false)}
                    whileHover={{ x: 20, scale: 1.05 }}
                  >
                    <span className="relative z-10">{item}</span>
                    <motion.div
                      className="absolute inset-0 bg-[#F5A623] -z-10"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: "left" }}
                    />
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden" id="hero">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover hero-image"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30" />
        <div className="hero-text relative z-10 flex h-full flex-col items-start justify-end px-6 md:px-12 pb-32 max-w-7xl mx-auto">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] mb-6"
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          >
            Experts since 1997
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-white/90 max-w-xl"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            Bhagwandas and son&apos;s Constructions is a comprehensive construction management team and general contractor.
          </motion.p>
        </div>
        <motion.div
          className="absolute bottom-16 right-8 md:right-12 text-white text-xs tracking-widest uppercase flex flex-col items-end gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span className="font-medium">Scroll to discover</span>
          <div className="w-px h-16 bg-white/70 animate-pulse" />
        </motion.div>
      </section>

      {/* Split Section: Our Story */}
      <section className="split-section min-h-screen flex items-center py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50/30 to-white pointer-events-none" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="split-content">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#F5A623] mb-4 font-bold">Our story</h3>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-zinc-900">
              Quality is not only our standard. It&apos;s also an attitude instilled in our company.
            </h2>
            <p className="text-lg text-zinc-700 leading-relaxed">
              Bhagwandas and son&apos;s began in 1997 as an interior finishing contractor in the region. Since then, we&apos;ve grown to become a full-service Construction Management team and General Contractor. Though we&apos;re considerably larger, our commitment to superior quality is as strong today as ever.
            </p>
          </div>
          <div className="split-image aspect-[4/3] rounded-2xl overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#F5A623]/20 to-transparent z-10 pointer-events-none" />
            <img src="/project-1.jpg" alt="Construction site" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Split Section: Client Commitment */}
      <section className="split-section min-h-screen flex items-center py-24 px-6 md:px-12 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#F5A623] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F5A623] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="split-image aspect-[4/3] rounded-2xl overflow-hidden order-2 md:order-1 relative shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tl from-[#F5A623]/20 to-transparent z-10 pointer-events-none" />
            <img src="/about-1.jpg" alt="Construction team" className="w-full h-full object-cover" />
          </div>
          <div className="split-content order-1 md:order-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#F5A623] mb-4 font-bold">Our client commitment</h3>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-white">
              Quality construction begins with a quality relationship.
            </h2>
            <p className="text-lg text-zinc-300 leading-relaxed">
              Quality construction is more than materials and craftsmanship. It stems from the quality of the relationship between client and contractor. At Bhagwandas and son&apos;s, we&apos;re mindful of fostering a family-like atmosphere.
            </p>
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Projects */}
      <section id="projects-wrapper" className="overflow-hidden bg-gradient-to-b from-white via-zinc-50 to-white py-24 relative">
        <div className="px-6 md:px-12 mb-12">
          <motion.h3 
            className="text-xs uppercase tracking-[0.25em] text-[#F5A623] mb-4 font-bold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Projects
          </motion.h3>
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-zinc-900"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our recent work
          </motion.h2>
        </div>
        <div id="projects-scroll" className="flex gap-6 px-6 md:px-12">
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-card flex-shrink-0 w-[40vw] md:w-[24vw] aspect-[3/4] rounded-2xl overflow-hidden relative p-8 flex flex-col justify-end"
            >
              <motion.img 
                src={i % 3 === 0 ? "/hero-bg.jpg" : i % 3 === 1 ? "/about-2.jpg" : "/project-2.jpg"} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                whileHover={{ scale: 1.1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <motion.div 
                className="relative z-10"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="text-xs uppercase tracking-widest text-white/80 mb-2">{project.category} • {project.year}</p>
                <h3 className="text-3xl md:text-4xl font-semibold text-white">{project.title}</h3>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision Section */}
      <section className="split-section min-h-screen flex items-center py-24 px-6 md:px-12 bg-gradient-to-br from-[#F5A623] to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="split-content">
            <h3 className="text-xs uppercase tracking-[0.25em] text-white/90 mb-4 font-bold">Our vision</h3>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-white">
              We go beyond the expected to find the best possible solution.
            </h2>
            <p className="text-lg text-white/90 leading-relaxed">
              We combine expertise, creativity, and attention to every detail—our ingredients for over two decades of success.
            </p>
          </div>
          <div className="split-image aspect-[4/3] rounded-2xl overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent z-10 pointer-events-none" />
            <img src="/about-2.jpg" alt="Our team" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-zinc-900 text-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-semibold mb-8">Let&apos;s build together</h2>
          <p className="text-xl text-zinc-400 mb-12">Ready to start your next project?</p>
          <a
            href="mailto:contact@bhagwandasconstructions.com"
            className="inline-block text-lg font-medium border-b-2 border-white pb-1 hover:border-zinc-400 transition-colors"
          >
            contact@bhagwandasconstructions.com
          </a>
          <div className="mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between gap-4 text-sm text-zinc-500">
            <p>© {new Date().getFullYear()} Bhagwandas and son&apos;s Constructions</p>
            <p>Experts since 1997</p>
          </div>
        </div>
      </footer>
      </motion.div>
    </>
  );
}
