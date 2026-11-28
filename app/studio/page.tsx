import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Studio",
  description: `${siteConfig.name} — sophisticated, confident, understated architecture and interior design studio. Fictional portfolio material.`,
};

const designPrinciples = [
  "Precision before ornament",
  "Light as a material",
  "Threshold before decoration",
  "Material honesty",
  "Quiet conversion",
  "Responsive dignity",
];

const teamRoles = [
  "Founder / Principal Architect",
  "Design Director",
  "Interior Design Lead",
  "Spatial Planner",
  "Project Manager",
];

export default function StudioPage() {
  return (
    <>
      <section className="page-header site-container" aria-labelledby="studio-title">
        <Reveal kind="stagger">
          <p className="eyebrow">Studio</p>
          <h1 id="studio-title" className="page-header__title">Space, material, light.</h1>
          <p className="lede" style={{ marginTop: "1.5rem" }}>
            A sophisticated, confident, and understated fictional studio exploring architecture and interior design as a single discipline.
          </p>
        </Reveal>
      </section>

      <section className="section site-container project-section" aria-labelledby="introduction">
        <Reveal kind="clip">
          <div className="image-frame media-ratio-4-5">
            <Image
              src="/images/atelier/studio-photo.webp"
              alt="Conceptual placeholder for a quiet studio atmosphere. Fictional portfolio material."
              width={1200}
              height={1500}
              sizes="(min-width: 900px) 40vw, 100vw"
            />
          </div>
        </Reveal>
        <Reveal kind="stagger">
          <p className="eyebrow">Studio introduction</p>
          <h2 id="introduction" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Intention without noise.
          </h2>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            {siteConfig.name} is a fictional luxury architecture and interior design studio. The work is conceptual portfolio material designed to demonstrate editorial structure, not to claim real projects or clients.
          </p>
        </Reveal>
      </section>

      <section className="section section--contrast" aria-labelledby="philosophy">
        <div className="site-container">
          <Reveal kind="stagger">
            <p className="eyebrow">Design philosophy</p>
            <h2 id="philosophy" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
              Architecture is more than what we build.
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              It is how a space makes you feel, how light moves through it, and how every detail finds its purpose. The studio responds with restraint, precision, and material clarity.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section site-container" aria-labelledby="approach">
        <Reveal kind="stagger">
          <p className="eyebrow">Creative approach</p>
          <h2 id="approach" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Quiet chapters.
          </h2>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Projects are presented as spatial stories: threshold, light, material, and pause. Motion supports reading; it does not replace it.
          </p>
        </Reveal>
      </section>

      <section className="section section--sand" aria-labelledby="team">
        <div className="site-container">
          <Reveal kind="stagger">
            <p className="eyebrow">Team presentation</p>
            <h2 id="team" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
              The studio.
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Fictional team structure. No real names, credentials, biographies, or photographs are claimed. Supply real team content and appropriately licensed images before launch.
            </p>
            <ul className="team-grid">
              {teamRoles.map((role) => (
                <li className="team-grid__item" key={role}>
                  <p className="meta">Fictional role</p>
                  <h3 className="display-md" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginTop: "0.75rem" }}>{role}</h3>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section site-container" aria-labelledby="principles">
        <Reveal kind="stagger">
          <p className="eyebrow">Design principles</p>
          <h2 id="principles" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Six principles.
          </h2>
          <ol className="services-list">
            {designPrinciples.map((principle, index) => (
              <li key={principle}>
                <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                <span>{principle}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="section site-container" aria-labelledby="services-overview">
        <Reveal kind="stagger">
          <p className="eyebrow">Services overview</p>
          <h2 id="services-overview" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Capabilities.
          </h2>
          <ol className="services-list">
            {siteConfig.services.map((service, index) => (
              <li key={service}>
                <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                <span>{service}</span>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: "2rem" }}>
            <Link href="/contact" className="btn">Start a conversation</Link>
          </p>
        </Reveal>
      </section>
    </>
  );
}
