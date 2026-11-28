"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type RevealKind = "fade" | "clip" | "stagger";

type RevealProps = {
  children: ReactNode;
  kind?: RevealKind;
  className?: string;
  id?: string;
};

export function Reveal({ children, kind = "fade", className = "", id }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      if (kind === "clip") {
        gsap.fromTo(
          element,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
              once: true,
            },
          },
        );
        return;
      }

      if (kind === "stagger") {
        gsap.fromTo(
          Array.from(element.children),
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          },
        );
        return;
      }

      gsap.fromTo(
        element,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, element);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
    };
  }, [kind]);

  return (
    <div
      ref={ref}
      id={id}
      className={`reveal ${kind === "clip" ? "reveal-clip" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
