export const siteConfig = {
  name: "ATELIER",
  tagline: "Spaces shaped by intention.",
  description:
    "ATELIER is a fictional luxury architecture and interior design studio exploring the relationship between space, material and light.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://interior-wn3u.vercel.app",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? "hello@atelier.example",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/",
  fictionalNotice:
    "Fictional portfolio material. No real clients, testimonials, awards, credentials, or performance claims are implied.",
  services: [
    "Architecture",
    "Interior Design",
    "Spatial Planning",
    "Design Consultation",
  ],
  process: [
    { number: "01", title: "Discovery" },
    { number: "02", title: "Concept" },
    { number: "03", title: "Design" },
    { number: "04", title: "Execution" },
  ],
  navigation: [
    { label: "Projects", href: "/projects" },
    { label: "Studio", href: "/studio" },
    { label: "Contact", href: "/contact" },
  ],
  projectTypes: [
    "Residential Architecture",
    "Commercial Architecture",
    "Interior Design",
    "Spatial Planning",
    "Design Consultation",
  ],
  budgetRanges: [
    "Under £100k",
    "£100k–£250k",
    "£250k–£500k",
    "£500k–£1m",
    "£1m+",
    "Not sure",
  ],
} as const;
