# ATELIER

Fictional luxury architecture and interior design studio — **ATELIER QUIET CHAPTERS**.

Spaces shaped by intention.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS + custom CSS tokens
- GSAP + ScrollTrigger
- Lucide React icons
- `next/font/google`: Cormorant Garamond, Manrope, IBM Plex Mono
- `next/image`, `next/link`, App Router metadata, sitemap, robots

No proprietary assets or third-party brand assets are included.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build and verify

```bash
npm run lint
npm run build
```

Production preview after a successful build:

```bash
npm run start
```

## Pages

- `/` Home
- `/projects` Projects with category filters
- `/projects/[slug]` Reusable project detail template
- `/studio` Studio
- `/contact` Contact + enquiry form

Fictional project slugs:

- `/projects/the-still-house`
- `/projects/monolith-residence`
- `/projects/form-house`
- `/projects/the-quiet-room`

## Environment variables

Copy `.env.example` to `.env.local` and adjust. Secrets must not be committed.

```bash
NEXT_PUBLIC_SITE_URL=https://interior-wn3u.vercel.app
NEXT_PUBLIC_STUDIO_EMAIL=hello@atelier.example
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/
STUDIO_ENQUIRY_WEBHOOK_URL=
```

- `NEXT_PUBLIC_*` values are exposed to the browser.
- `STUDIO_ENQUIRY_WEBHOOK_URL` is server-only. Do not prefix it with `NEXT_PUBLIC_`.
- `/contact` validates required fields and returns an error if no enquiry backend is configured. It never reports fake delivery.

## Enquiry backend

The server action validates `name`, `email`, `projectType`, `budget`, `description`, and optional `phone`. If `STUDIO_ENQUIRY_WEBHOOK_URL` is set, it POSTs JSON:

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "projectType": "string",
  "budget": "string",
  "description": "string",
  "submittedAt": "ISO-8601 string"
}
```

Success is shown only when the backend responds with HTTP 2xx. A mailto link is also provided for manual email. No database, authentication, CRM, or email provider is bundled.

## Content

- `content/site.ts` — studio name, tagline, services, process, contact, navigation
- `content/projects.ts` — typed fictional projects and metadata
- `public/images/atelier/` — high-resolution Pexels photographs converted to WebP + original SVG fallbacks; see `SOURCES.md`
- `scripts/fetch-pexels-assets.mjs` — re-downloads the selected Pexels assets, converts to WebP, applies restrained saturation matching, strips metadata, writes `SOURCES.md`

## Asset requirements before real launch

Selected Pexels photography is included. Replace or add appropriately licensed photography as needed:

- 8–12 architectural photographs
- 8–12 interior photographs
- 4–6 material/detail photographs
- real studio logo/wordmark
- real team photographs if team names/images are used
- real studio contact/social links
- real Open Graph image if sharing previews are required

WebP/AVIF responsive images are recommended. Keep meaningful alt text. Do not invent testimonials, awards, clients, credentials, budgets, or performance statistics.

## Accessibility and motion

- Semantic landmarks and headings
- Skip link
- Keyboard-accessible navigation and controls
- Visible focus states
- Mobile drawer with Escape close and body scroll lock
- Form validation with `aria-invalid`, `aria-describedby`, and live status
- No custom cursor
- Reduced-motion support; GSAP animations are skipped when `prefers-reduced-motion: reduce` matches
- No horizontal overflow intent

## Deployment

Use any Node.js-compatible Next.js host or static output after reviewing server-action requirements. If static export is used, disable server actions and provide an external form endpoint. Configure `NEXT_PUBLIC_SITE_URL`, contact variables, and `STUDIO_ENQUIRY_WEBHOOK_URL`. No API keys or secrets are exposed in client code.

## Known limitations

- Fictional portfolio; not a real studio.
- Real licensed photography is used; replace any selected image if editorial review prefers different imagery. See `public/images/atelier/SOURCES.md`.
- No enquiry backend is bundled; form delivery requires `STUDIO_ENQUIRY_WEBHOOK_URL`.
- Footer social link is a configurable placeholder unless `NEXT_PUBLIC_INSTAGRAM_URL` is set.
- No CMS, database, analytics, authentication, or internationalisation is included.
