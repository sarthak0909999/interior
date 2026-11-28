import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const outDir = path.resolve("public/images/atelier");
const tempDir = path.resolve(".next/image-downloads");

const assets = [
  {
    name: "hero-photo",
    url: "https://images.pexels.com/photos/17174768/pexels-photo-17174768.jpeg",
    source: "https://www.pexels.com/photo/stylish-modern-villa-17174768",
    credit: "Viktoriia Kondratiuk",
  },
  {
    name: "the-still-house-photo",
    url: "https://images.pexels.com/photos/28054862/pexels-photo-28054862.jpeg",
    source: "https://www.pexels.com/photo/the-villa-is-located-on-the-top-of-a-hill-with-a-pool-and-a-terrace-28054862",
    credit: "Ahmet ÇÖTÜR",
  },
  {
    name: "monolith-residence-photo",
    url: "https://images.pexels.com/photos/38344729/pexels-photo-38344729.jpeg",
    source: "https://www.pexels.com/photo/minimalist-interior-with-sunlit-concrete-walls-38344729",
    credit: "David Hernandez",
  },
  {
    name: "form-house-photo",
    url: "https://images.pexels.com/photos/4408555/pexels-photo-4408555.jpeg",
    source: "https://www.pexels.com/photo/hallway-of-a-gray-concrete-building-with-marble-floors-4408555",
    credit: "Enes Ersahin",
  },
  {
    name: "the-quiet-room-photo",
    url: "https://images.pexels.com/photos/8022842/pexels-photo-8022842.jpeg",
    source: "https://www.pexels.com/photo/minimal-design-of-a-corridor-8022842",
    credit: "Stanislav Kondratiev",
  },
  {
    name: "philosophy-photo",
    url: "https://images.pexels.com/photos/36248805/pexels-photo-36248805.jpeg",
    source: "https://www.pexels.com/photo/minimalist-concrete-architectural-interior-36248805",
    credit: "Yulia Shapereva",
  },
  {
    name: "studio-photo",
    url: "https://images.pexels.com/photos/36809500/pexels-photo-36809500.jpeg",
    source: "https://www.pexels.com/photo/architectural-design-studio-wall-with-blueprints-36809500",
    credit: "Jesus Rivera",
  },
  {
    name: "contact-photo",
    url: "https://images.pexels.com/photos/11819764/pexels-photo-11819764.png",
    source: "https://www.pexels.com/photo/doorways-inside-a-building-hall-11819764",
    credit: "Paul Buijs",
  },
  {
    name: "gallery-minimalist-sunlight",
    url: "https://images.pexels.com/photos/30490954/pexels-photo-30490954.jpeg",
    source: "https://www.pexels.com/photo/sunlight-streaming-in-minimalist-interior-30490954",
    credit: "Jan van der Wolf",
  },
  {
    name: "gallery-concrete-texture",
    url: "https://images.pexels.com/photos/29404047/pexels-photo-29404047.jpeg",
    source: "https://www.pexels.com/photo/minimalist-concrete-wall-with-textured-surface-29404047",
    credit: "Muharrem Alper",
  },
  {
    name: "gallery-concrete-shadow",
    url: "https://images.pexels.com/photos/34868966/pexels-photo-34868966.jpeg",
    source: "https://www.pexels.com/photo/minimalist-concrete-wall-with-shadow-patterns-34868966",
    credit: "Simeon Galabov",
  },
  {
    name: "gallery-concrete-wall",
    url: "https://images.pexels.com/photos/2455074/pexels-photo-2455074.jpeg",
    source: "https://www.pexels.com/photo/concrete-wall-2455074",
    credit: "H&CO",
  },
  {
    name: "gallery-corridor",
    url: "https://images.pexels.com/photos/28884361/pexels-photo-28884361.jpeg",
    source: "https://www.pexels.com/photo/symmetrical-concrete-corridor-in-black-and-white-28884361",
    credit: "Afiqah Ct",
  },
  {
    name: "gallery-corridor-monochrome",
    url: "https://images.pexels.com/photos/33859571/pexels-photo-33859571.jpeg",
    source: "https://www.pexels.com/photo/monochrome-corridor-with-geometric-architecture-33859571",
    credit: "Zhang Thomas",
  },
  {
    name: "gallery-corridor-shadows",
    url: "https://images.pexels.com/photos/39186389/pexels-photo-39186389.jpeg",
    source: "https://www.pexels.com/photo/black-and-white-modern-corridor-with-shadows-39186389",
    credit: "Thang Nguyen",
  },
  {
    name: "gallery-corridor-open",
    url: "https://images.pexels.com/photos/2464443/pexels-photo-2464443.jpeg",
    source: "https://www.pexels.com/photo/photo-of-empty-corridor-2464443",
    credit: "Adrien Olichon",
  },
  {
    name: "gallery-corridor-glass",
    url: "https://images.pexels.com/photos/6208143/pexels-photo-6208143.jpeg",
    source: "https://www.pexels.com/photo/corridor-of-modern-building-with-glass-walls-6208143",
    credit: "Vladimir Gladkov",
  },
  {
    name: "gallery-oak-kitchen",
    url: "https://images.pexels.com/photos/29239239/pexels-photo-29239239.jpeg",
    source: "https://www.pexels.com/photo/cozy-vintage-kitchen-interior-with-oak-cabinets-29239239",
    credit: "Stephen McDaniel",
  },
  {
    name: "gallery-wood-floor",
    url: "https://images.pexels.com/photos/7865621/pexels-photo-7865621.jpeg",
    source: "https://www.pexels.com/photo/empty-interior-with-white-walls-and-wooden-floor-7865621",
    credit: "Gustavo Galeano Maz",
  },
  {
    name: "gallery-minimalist-luxury",
    url: "https://images.pexels.com/photos/7031578/pexels-photo-7031578.jpeg",
    source: "https://www.pexels.com/photo/minimalist-luxury-house-interior-design-7031578",
    credit: "Max Vakhtbovych",
  },
  {
    name: "material-travertine",
    url: "https://images.pexels.com/photos/36671204/pexels-photo-36671204.jpeg",
    source: "https://www.pexels.com/photo/unique-textures-in-pamukkale-s-travertine-formations-36671204",
    credit: "Mari Ell Mets",
  },
  {
    name: "material-concrete",
    url: "https://images.pexels.com/photos/16776142/pexels-photo-16776142.jpeg",
    source: "https://www.pexels.com/photo/close-up-of-the-concrete-surface-16776142",
    credit: "Aknarin Thika",
  },
  {
    name: "material-oak",
    url: "https://images.pexels.com/photos/37225886/pexels-photo-37225886.jpeg",
    source: "https://www.pexels.com/photo/detailed-oak-wood-texture-with-natural-knots-37225886",
    credit: "Chris Steele",
  },
  {
    name: "material-stone",
    url: "https://images.pexels.com/photos/11255507/pexels-photo-11255507.jpeg",
    source: "https://www.pexels.com/photo/close-up-of-the-texture-of-a-stone-11255507",
    credit: "Seamlesstextures",
  },
];

await mkdir(outDir, { recursive: true });
await mkdir(tempDir, { recursive: true });

for (const asset of assets) {
  const response = await fetch(asset.url);
  if (!response.ok) {
    throw new Error(`Failed ${asset.name}: ${response.status} ${response.statusText}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await sharp(buffer)
    .resize({ width: 2400, withoutEnlargement: true })
    .modulate({ saturation: 0.96 })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, `${asset.name}.webp`));
}

const sources = [
  "# Image sources",
  "",
  "All images are sourced from Pexels under the Pexels License unless otherwise noted. No watermarked images are used. No layout, typography, animation, or functionality is changed.",
  "",
  ...assets.flatMap((asset) => [
    `## ${asset.name}.webp`,
    `- Source page: ${asset.source}`,
    `- Direct image: ${asset.url}`,
    `- Credit: ${asset.credit}`,
    `- License: Pexels License https://www.pexels.com/license/`,
    "",
  ]),
].join("\n");

await writeFile(path.join(outDir, "SOURCES.md"), sources);
