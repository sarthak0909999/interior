import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project conversation with ${siteConfig.name}. Fictional studio enquiry experience.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-header site-container" aria-labelledby="contact-title">
        <Reveal kind="stagger">
          <p className="eyebrow">Contact</p>
          <h1 id="contact-title" className="page-header__title">Let&apos;s shape something meaningful.</h1>
          <p className="lede" style={{ marginTop: "1.5rem" }}>
            Have a project in mind? Share a few details and start a conversation with the studio.
          </p>
        </Reveal>
      </section>

      <section className="section section--tight site-container" aria-labelledby="enquiry-title">
        <div className="contact-grid">
          <Reveal kind="stagger">
            <p className="eyebrow">Premium enquiry</p>
            <h2 id="enquiry-title" className="display-md" style={{ maxWidth: "12ch", marginTop: "1rem" }}>
              Tell us about your project.
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              The form validates required fields. Delivery is active only when `STUDIO_ENQUIRY_WEBHOOK_URL` is configured on the server; otherwise no fake success is shown.
            </p>

            <div style={{ marginTop: "2rem", display: "grid", gap: "1rem" }}>
              <a href={`mailto:${siteConfig.email}`} className="btn">
                <Mail size={16} aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn">
                <ArrowUpRight size={16} aria-hidden="true" />
                Instagram
              </a>
              <Link href="/studio" className="btn">Read the studio</Link>
            </div>

            <p className="fictional-note" style={{ marginTop: "2rem" }}>{siteConfig.fictionalNotice}</p>

            <div className="image-frame media-ratio-4-5" style={{ marginTop: "2rem" }}>
              <Image
                src="/images/atelier/contact-photo.webp"
                alt="Minimalist hallway in a modern building with clean lines and natural light."
                width={1200}
                height={1500}
                sizes="(min-width: 1000px) 42vw, 100vw"
              />
            </div>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
