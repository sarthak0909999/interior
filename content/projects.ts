export type ProjectCategory =
  | "Residential Architecture"
  | "Interior Design"
  | "Commercial Architecture";

export type ProjectFilter =
  | "All Projects"
  | "Residential"
  | "Commercial"
  | "Interior Design";

export type ProjectGalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  filterCategory: Exclude<ProjectFilter, "All Projects">;
  location: string;
  year: string;
  order: number;
  featured: boolean;
  coverImage: string;
  coverAlt: string;
  introduction: string;
  overview: string;
  concept: string;
  conclusion: string;
  specs: Array<{ label: string; value: string }>;
  materials: Array<{ title: string; body: string }>;
  gallery: ProjectGalleryImage[];
};

export const projects: Project[] = [
  {
    slug: "the-still-house",
    title: "THE STILL HOUSE",
    category: "Residential Architecture",
    filterCategory: "Residential",
    location: "Cotswolds, England",
    year: "2024",
    order: 1,
    featured: true,
    coverImage: "/images/atelier/the-still-house-photo.webp",
    coverAlt:
      "Architectural photograph for a restrained stone residence with deep shadow and quiet fenestration. Fictional project material.",
    introduction:
      "A fictional residential architecture project exploring quiet massing, threshold, and the relationship between a house and a sloping site.",
    overview:
      "The concept imagines a compact residence organised around a sheltered court, with warm mineral walls, low openings, and carefully controlled daylight. The narrative is fictional and intended to demonstrate project-detail structure, not to describe a built work.",
    concept:
      "Stillness is treated as spatial order: long sightlines, recessed entrances, material contrast, and rooms that respond to light without visual noise.",
    conclusion:
      "The project closes with a sequence of quiet spaces where material, light, and silence reinforce one another. No construction outcome or client result is claimed.",
    specs: [
      { label: "Category", value: "Residential Architecture" },
      { label: "Location", value: "Cotswolds, England" },
      { label: "Year", value: "2024" },
      { label: "Scope", value: "Concept architecture; fictional portfolio material" },
      { label: "Site", value: "Sloping landscape with sheltered court" },
      { label: "Materials", value: "Stone, timber, lime plaster, restrained metal" },
    ],
    materials: [
      {
        title: "Warm mineral wall",
        body: "A fictional material study suggesting lime-rendered walls with matte finish and subtle tonal variation.",
      },
      {
        title: "Quiet threshold",
        body: "Recessed entrance detailing keeps movement legible without adding ornament.",
      },
      {
        title: "Natural timber",
        body: "Timber is used as structure and soft contrast, not as decorative clutter.",
      },
      {
        title: "Controlled daylight",
        body: "Openings are sized to preserve privacy while allowing light to travel through rooms.",
      },
    ],
    gallery: [
      {
        src: "/images/atelier/gallery-minimalist-sunlight.webp",
        alt: "Architectural photograph for a quiet stone residence. Fictional project material.",
        caption: "Concept image — fictional",
      },
      {
        src: "/images/atelier/gallery-concrete-texture.webp",
        alt: "Architectural photograph for a restrained threshold detail. Fictional project material.",
        caption: "Threshold study — fictional",
      },
      {
        src: "/images/atelier/gallery-wood-floor.webp",
        alt: "Architectural photograph for a minimal interior with timber and stone. Fictional project material.",
        caption: "Interior study — fictional",
      },
    ],
  },
  {
    slug: "monolith-residence",
    title: "MONOLITH RESIDENCE",
    category: "Interior Design",
    filterCategory: "Interior Design",
    location: "London, England",
    year: "2023",
    order: 2,
    featured: true,
    coverImage: "/images/atelier/monolith-residence-photo.webp",
    coverAlt:
      "Architectural photograph for a monolithic interior with stone, shadow, and sculptural massing. Fictional project material.",
    introduction:
      "A fictional interior design project about material mass, spatial pause, and quiet domestic ritual.",
    overview:
      "The concept imagines a residence interior built around a continuous stone plane, recessed storage, and carefully framed views. This is fictional portfolio material used to demonstrate editorial project structure.",
    concept:
      "MONOLITH RESIDENCE tests how a single material can define scale without overwhelming the space, balancing heaviness with soft light and clear circulation.",
    conclusion:
      "The interior resolves into calm, layered zones supported by precise joinery and restrained colour. No client, budget, or completion claim is made.",
    specs: [
      { label: "Category", value: "Interior Design" },
      { label: "Location", value: "London, England" },
      { label: "Year", value: "2023" },
      { label: "Scope", value: "Interior concept; fictional portfolio material" },
      { label: "Material palette", value: "Stone, warm black, textile, brass accent" },
      { label: "Lighting", value: "Concealed and articulated ambient light" },
    ],
    materials: [
      {
        title: "Continuous stone",
        body: "A sculptural material study exploring seams, edges, and scale in interior walls.",
      },
      {
        title: "Recessed storage",
        body: "Joinery is concealed to keep surfaces quiet and circulation clear.",
      },
      {
        title: "Warm black",
        body: "A deep matte finish creates contrast without relying on pure black.",
      },
      {
        title: "Textile restraint",
        body: "Soft surfaces are used sparingly to balance material density.",
      },
    ],
    gallery: [
      {
        src: "/images/atelier/gallery-concrete-shadow.webp",
        alt: "Architectural photograph for monolithic interior massing. Fictional project material.",
        caption: "Concept image — fictional",
      },
      {
        src: "/images/atelier/gallery-concrete-wall.webp",
        alt: "Architectural photograph for stone joinery and shadow. Fictional project material.",
        caption: "Material detail — fictional",
      },
      {
        src: "/images/atelier/gallery-corridor.webp",
        alt: "Architectural photograph for a quiet domestic interior. Fictional project material.",
        caption: "Interior study — fictional",
      },
    ],
  },
  {
    slug: "form-house",
    title: "FORM HOUSE",
    category: "Commercial Architecture",
    filterCategory: "Commercial",
    location: "Manchester, England",
    year: "2022",
    order: 3,
    featured: true,
    coverImage: "/images/atelier/form-house-photo.webp",
    coverAlt:
      "Architectural photograph for commercial architecture with geometric massing and sand tones. Fictional project material.",
    introduction:
      "A fictional commercial architecture project exploring legibility, public threshold, and material precision.",
    overview:
      "The concept imagines a public-facing building with a clear entry sequence, articulated envelope, and calm internal spatial order. No real commission, client, or performance result is implied.",
    concept:
      "FORM HOUSE treats public use as a spatial opportunity: readable entrance, controlled daylight, robust materials, and restrained signage.",
    conclusion:
      "The project concludes with a public form that is legible, durable, and quiet. It remains fictional portfolio material.",
    specs: [
      { label: "Category", value: "Commercial Architecture" },
      { label: "Location", value: "Manchester, England" },
      { label: "Year", value: "2022" },
      { label: "Scope", value: "Commercial concept; fictional portfolio material" },
      { label: "Public realm", value: "Considered threshold and approach" },
      { label: "Materials", value: "Fibre cement, stone, timber, restrained metal" },
    ],
    materials: [
      {
        title: "Robust envelope",
        body: "Durable material study suited to public use and restrained maintenance.",
      },
      {
        title: "Public threshold",
        body: "Entry sequence is made legible without theatrical signage.",
      },
      {
        title: "Daylight control",
        body: "Solar control is considered as part of spatial clarity.",
      },
      {
        title: "Quiet structure",
        body: "Structure is expressed with precision rather than decoration.",
      },
    ],
    gallery: [
      {
        src: "/images/atelier/gallery-corridor-monochrome.webp",
        alt: "Architectural photograph for commercial architecture massing. Fictional project material.",
        caption: "Concept image — fictional",
      },
      {
        src: "/images/atelier/gallery-corridor-shadows.webp",
        alt: "Architectural photograph for a public threshold detail. Fictional project material.",
        caption: "Threshold study — fictional",
      },
      {
        src: "/images/atelier/gallery-corridor-open.webp",
        alt: "Architectural photograph for a commercial interior. Fictional project material.",
        caption: "Interior study — fictional",
      },
    ],
  },
  {
    slug: "the-quiet-room",
    title: "THE QUIET ROOM",
    category: "Interior Design",
    filterCategory: "Interior Design",
    location: "Edinburgh, Scotland",
    year: "2021",
    order: 4,
    featured: true,
    coverImage: "/images/atelier/the-quiet-room-photo.webp",
    coverAlt:
      "Architectural photograph for a quiet room with soft shadow, textile, and stone. Fictional project material.",
    introduction:
      "A fictional interior design project focused on restraint, atmosphere, and material layering.",
    overview:
      "The concept imagines a single quiet room organised around light, texture, and a clear spatial pause. It is fictional portfolio material, not a real interior project.",
    concept:
      "THE QUIET ROOM reduces the composition to essential elements: warm field, soft shadow, material contrast, and a sense of stillness.",
    conclusion:
      "The room resolves into a calm, usable space with no unnecessary ornament. No client or outcome claim is made.",
    specs: [
      { label: "Category", value: "Interior Design" },
      { label: "Location", value: "Edinburgh, Scotland" },
      { label: "Year", value: "2021" },
      { label: "Scope", value: "Interior concept; fictional portfolio material" },
      { label: "Materials", value: "Stone, linen, wool, natural timber" },
      { label: "Lighting", value: "Soft ambient and articulated accent light" },
    ],
    materials: [
      {
        title: "Soft shadow",
        body: "Lighting and spacing create a quiet atmosphere without decorative effects.",
      },
      {
        title: "Natural textile",
        body: "Linen and wool studies add tactility while preserving restraint.",
      },
      {
        title: "Stone field",
        body: "A warm stone surface grounds the room.",
      },
      {
        title: "Clear spatial pause",
        body: "The room is organised around stillness rather than clutter.",
      },
    ],
    gallery: [
      {
        src: "/images/atelier/gallery-corridor-glass.webp",
        alt: "Architectural photograph for a quiet interior. Fictional project material.",
        caption: "Concept image — fictional",
      },
      {
        src: "/images/atelier/gallery-oak-kitchen.webp",
        alt: "Architectural photograph for textile and stone detail. Fictional project material.",
        caption: "Material detail — fictional",
      },
      {
        src: "/images/atelier/gallery-minimalist-luxury.webp",
        alt: "Architectural photograph for a quiet room with soft light. Fictional project material.",
        caption: "Interior study — fictional",
      },
    ],
  },
];

export const materialImages = [
  {
    src: "/images/atelier/material-travertine.webp",
    alt: "Detailed travertine stone surface with natural texture.",
  },
  {
    src: "/images/atelier/material-concrete.webp",
    alt: "Close-up of textured concrete surface with subtle abstract patterns.",
  },
  {
    src: "/images/atelier/material-oak.webp",
    alt: "Detailed oak wood texture with natural knots and grain patterns.",
  },
  {
    src: "/images/atelier/material-stone.webp",
    alt: "Close-up of natural stone texture with intricate patterns.",
  },
] as const;

export const projectFilters: ProjectFilter[] = [
  "All Projects",
  "Residential",
  "Commercial",
  "Interior Design",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getOrderedProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getOrderedProjects().filter((project) => project.featured);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const ordered = getOrderedProjects();
  const index = ordered.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: ordered[(index - 1 + ordered.length) % ordered.length] ?? null,
    next: ordered[(index + 1) % ordered.length] ?? null,
  };
}
