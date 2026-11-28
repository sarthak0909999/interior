import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero/hero";
import { ChapterCard } from "@/components/projects/chapter-card";
import { Reveal } from "@/components/motion/reveal";
import { getFeaturedProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      {/* Section 01 — Navigation lives in app/layout.tsx; Section 02 — Hero. */}
      <Hero />

      {/* Section 03 — Selected Works */}
      <section className="section site-container" aria-labelledby="selected-works">
        <Reveal kind="stagger" className="chapter-grid">
          <p className="eyebrow">Selected Works</p>
          <h2 id="selected-works" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Four fictional chapters.
          </h2>
          <p className="lede">A restrained sequence of concept projects rendered as editorial spreads.</p>
        </Reveal>

        <div className="chapter-grid" style={{ marginTop: "clamp(3rem, 8vw, 7rem)" }}>
          {featuredProjects.map((project, index) => (
            <ChapterCard
              key={project.slug}
              project={project}
              index={index}
              reverse={index % 2 === 1}
              contrast={index % 2 === 1}
            />
          ))}
        </div>
      </section>

      {/* Section 04 — Studio Philosophy */}
      <section className="section section--contrast" aria-labelledby="philosophy">
        <div className="site-container project-section">
          <Reveal kind="clip">
            <div className="image-frame media-ratio-4-5" style={{ borderColor: "color-mix(in srgb, var(--contrast-fg) 22%, transparent)" }}>
              <Image
                src="/images/atelier/philosophy-photo.webp"
                alt="Conceptual placeholder for a quiet studio atmosphere. Fictional portfolio material."
                width={1200}
                height={1500}
                sizes="(min-width: 900px) 40vw, 100vw"
              />
            </div>
          </Reveal>

          <Reveal kind="stagger">
            <p className="eyebrow">Studio Philosophy</p>
            <h2 id="philosophy" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
              Architecture is more than what we build.
            </h2>
            <p className="lede" style={{ marginTop: "1.5rem" }}>
              It is how a space makes you feel, how light moves through it, and how every detail finds its purpose.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 05 — Services */}
      <section className="section site-container" aria-labelledby="services">
        <Reveal kind="stagger">
          <p className="eyebrow">Services</p>
          <h2 id="services" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Quiet precision.
          </h2>
          <ol className="services-list">
            {siteConfig.services.map((service, index) => (
              <li key={service}>
                <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                <span>{service}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Section 06 — Our Process */}
      <section className="section section--sand" aria-labelledby="process">
        <div className="site-container">
          <Reveal kind="stagger">
            <p className="eyebrow">Our Process</p>
            <h2 id="process" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
              Four stages.
            </h2>
            <ol className="process-list">
              {siteConfig.process.map((stage) => (
                <li key={stage.number}>
                  <span className="meta process-list__number">{stage.number}</span>
                  <h3 className="display-md" style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)" }}>{stage.title}</h3>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Section 07 — Contact CTA */}
      <section className="section section--contrast" aria-labelledby="contact-cta">
        <div className="site-container">
          <Reveal kind="stagger">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-cta" className="display-xl" style={{ maxWidth: "12ch", marginTop: "1rem" }}>
              Let&apos;s shape something meaningful.
            </h2>
            <p className="lede" style={{ marginTop: "1.5rem" }}>
              Have a project in mind? Start a conversation with our studio.
            </p>
            <p style={{ marginTop: "2rem" }}>
              <Link href="/contact" className="btn btn--solid">Start a project</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 08 — Footer lives in app/layout.tsx. */}
      <p className="sr-only">{siteConfig.fictionalNotice}</p>
    </>
  );
}
