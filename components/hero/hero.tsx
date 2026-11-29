"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/content/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content) return;

    // No JS entrance state: the hero is always visible, even if motion never runs.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const image = bg.querySelector("img");
      if (image) {
        gsap.fromTo(
          image,
          { scale: 1.02 },
          {
            scale: 1.14,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
          },
        );
      }
      gsap.fromTo(
        content,
        { y: 0 },
        {
          y: -48,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
        },
      );
    }, section);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <div ref={bgRef} className="hero__bg" aria-hidden="true">
        <Image
          src="/images/atelier/hero-photo.webp"
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div ref={contentRef} className="hero__content">
        <p className="eyebrow">ATELIER · Architecture &amp; Interior Design</p>
        <h1 id="hero-title" ref={titleRef} className="hero__title">
          {siteConfig.tagline}
        </h1>
        <p className="hero__lede">
          An independent architecture and interior design studio exploring the
          relationship between space, material and light.
        </p>
        <div className="hero__actions">
          <Link href="/projects" className="hero__cta">
            Explore selected works <span aria-hidden="true">→</span>
          </Link>
          <Link href="/studio" className="hero__textlink">
            The studio
          </Link>
        </div>
      </div>

      <div className="hero__feature">
        <span className="hero__feature-label">Featured chapter · 01</span>
        <Link href="/projects/the-still-house" className="hero__feature-link">
          THE STILL HOUSE <span aria-hidden="true">↗</span>
        </Link>
        <span className="hero__feature-note">Residential architecture — a study in quiet massing.</span>
      </div>

      <div className="hero__index" aria-hidden="true">
        <span>01 / 04</span>
        <span className="hero__index-line" />
        <span>Selected works</span>
      </div>

      <span className="hero__scroll" aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}
