"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/content/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const ledeRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const title = titleRef.current;
    const lede = ledeRef.current;
    if (!section || !bg || !title || !lede) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=55%",
          scrub: true,
        },
      });

      timeline.fromTo(
        bg,
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
        0,
      );

      timeline.fromTo(
        bg.querySelector("img"),
        { scale: 1.08 },
        { scale: 1, ease: "none" },
        0,
      );

      timeline.fromTo(
        [title, lede],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, ease: "none", stagger: 0.08 },
        0.15,
      );
    }, section);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
    };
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

      <div className="hero__content">
        <p className="eyebrow">ATELIER · Architecture &amp; Interior Design</p>
        <h1 id="hero-title" ref={titleRef} className="hero__title">
          {siteConfig.tagline}
        </h1>
        <p ref={ledeRef} className="hero__lede">
          An independent architecture and interior design studio exploring the relationship between space, material and light.
        </p>
      </div>

      <span className="hero__scroll" aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}
