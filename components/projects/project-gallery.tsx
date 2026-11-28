"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectGalleryImage } from "@/content/projects";

type ProjectGalleryProps = {
  images: ProjectGalleryImage[];
  title: string;
};

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  if (!active) return null;

  const previous = () => setActiveIndex((index) => (index - 1 + images.length) % images.length);
  const next = () => setActiveIndex((index) => (index + 1) % images.length);

  return (
    <section aria-label={`${title} image gallery`} className="reveal-clip">
      <div className="image-frame" style={{ aspectRatio: "16 / 9", border: 0 }}>
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt}
          width={1600}
          height={900}
          sizes="100vw"
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "opacity 320ms ease" }}
        />
      </div>

      <div className="gallery-grid" role="list">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="gallery-grid__item"
            role="listitem"
            aria-label={`Show image ${index + 1}: ${image.alt}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
            style={{ padding: 0, border: 0, background: "transparent", cursor: "pointer", outlineOffset: "-4px" }}
          >
            <span className="image-frame media-ratio-16-9" style={{ display: "block", width: "100%" }}>
              <Image src={image.src} alt="" width={800} height={450} sizes="(min-width: 1100px) 33vw, 100vw" />
            </span>
          </button>
        ))}
      </div>

      <div className="project-nav" style={{ borderTop: 0, paddingTop: "1.5rem" }}>
        <button type="button" className="icon-btn" aria-label="Previous image" onClick={previous}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <span className="meta" aria-live="polite">
          {activeIndex + 1} / {images.length}
          {active.caption ? ` · ${active.caption}` : ""}
        </span>
        <button type="button" className="icon-btn" aria-label="Next image" onClick={next}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
