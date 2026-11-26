# ARS TRADERS — Website

Catalogue and enquiry website for automotive fasteners and hardware.
React 19 · Vite 7 · TypeScript · Tailwind CSS v4 · React Router · Lucide icons.
Every page is prerendered to static HTML at build time (fast, search-engine friendly).

## Run locally (Windows, VS Code)

Requires Node.js 20.19+ (developed on Node 26) and npm.

```powershell
cd C:\ARS\Website
npm install        # first time only
npm run dev        # http://localhost:5173
```

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Development server with hot reload               |
| `npm run build`   | Type-check, production build, then prerender every page to static HTML in `dist/` |
| `npm run preview` | Serve `dist/` locally exactly like a static host (`/about` → `about/index.html`, unknown → `404.html`) |
| `npm run lint`    | ESLint                                           |
| `npm run photos`  | Process photos in `product-photos/` (also runs automatically with dev/build) |
| `npm run catalogue:review` | Regenerate `product catalouge/catalogue-review.md` (catalogue wording vs website text + open questions) |

During development, `/styleguide` shows every design token and UI component.
It is not included in production builds.

## Where things live

```
src/
  config/site.ts        Company name, phone, WhatsApp, email, address, hours, socials, nav
  data/categories.ts    Product categories (order = menu/filter order)
  data/products.ts      Product catalogue — source of truth: product catalouge/ARSTraders.pdf
  data/vehicles.ts      Vehicle names used for fitment and the "Vehicle" filter
  types/catalogue.ts    Data model for categories and products
  utils/catalogueSearch.ts  Search/filter logic (size-format aware: 13mm = 13 mm, 13x20 = 13*20 = 13 × 20)
  styles/index.css      Design tokens (colours, fonts, radii, shadows) + base styles
  components/ui/        Reusable primitives: Button, Section, SectionHeading, Eyebrow, Tag, ImageFrame, Logo
  components/layout/    Page shell, SEO tags, error boundary
  pages/                One file per page
  utils/                Helpers (class names, phone/WhatsApp links)
  routes.tsx            Route table
public/
  images/brand/         Logo emblem + full logo (generated from Assets/logo)
  images/products/      Product photos (add here, reference from data/products.ts)
  documents/            Downloadable files (e.g. catalogue PDF)
```

### Updating company details
Edit `src/config/site.ts`. Fields left `undefined` (email, address, hours, socials)
are hidden everywhere on the site until filled in.

### Adding or editing a product
Edit `src/data/products.ts`. Each size line is written as
`v('catalogue wording', 'size', 'description', ['vehicle-ids'])`; vehicle ids are listed in
`src/data/vehicles.ts`. Pages, menus, filters and counts update automatically.
Run `npm run catalogue:review` afterwards to refresh the review document.

### Adding product photos (easy way)
1. Copy photos into **`Website/product-photos/`**, named after the product —
   e.g. `collar-nut.jpg`, `collar-nut-2.jpg`. Every valid name is listed in
   `product-photos/PHOTO NAMES - read me.txt` (kept up to date automatically).
2. Run `npm run build` (or `npm run dev`, or just `npm run photos`).

`scripts/product-photos.mjs` then auto-rotates each photo, removes EXIF/GPS metadata,
makes 600 px and 1200 px WebP versions in `public/images/products/auto/`, and writes
`src/data/productPhotos.generated.ts`. Mistyped names are reported with a suggestion
(the build does not fail). Deleting a photo from the folder removes it from the site.
JPG, PNG and WebP are supported; iPhone HEIC photos must be exported as JPG.

Products without a photo automatically show a "Product photo coming soon" placeholder.
(Photos can also be listed by hand in a product's `images` array in `src/data/products.ts`;
folder photos are shown first.)

## How the production build works
1. `vite build` — the browser app (each page type is its own lazily loaded file).
2. `vite build --ssr src/entry-server.tsx` — a build-time renderer (not a server).
3. `scripts/prerender.mjs` — writes `dist/<page>/index.html` for all 45 URLs in
   `src/prerenderPaths.ts` with real content, title, description, Open Graph tags and
   structured data; plus `404.html`, `robots.txt` and (once the domain is set) `sitemap.xml`.
   Search engines and link previews read this HTML directly; in the browser the app takes over.

`dist/` is a plain static site — upload it to any static host. No server or database.

**Build safety check:** the prerender step fails the build if React is bundled more than
once. (Vite 8 / Rolldown 1.2.19 did this intermittently, producing a blank site — which is
why this project uses Vite 7. See the note in `vite.config.ts`.)

### Domain (when you have one)
Create `Website/.env.production` (see `.env.example`):
```
VITE_SITE_URL=https://www.your-domain.in
```
Rebuild. This turns on canonical URLs, absolute social-preview image URLs and `sitemap.xml`.

## Data integrity rules
- Only information supplied by ARS is published. No invented specifications,
  grades, standards, prices, stock levels, certifications or company history.
- Every category/product records its `source` (catalogue slide, design file, or demo).

## Enquiries — how they are delivered
There is no server. The enquiry form (Contact and `/enquiry` pages) validates the
details, then opens **WhatsApp** or the visitor's **email app** with the enquiry
filled in; the visitor presses Send. The site never claims an enquiry was received.
To add automatic delivery later (e.g. Web3Forms or Formspree, free tiers), post
`buildEnquiryText(fields)` from `src/components/forms/EnquiryForm.tsx` — see
`src/utils/enquiry.ts`.

## Before going live — checklist
- [ ] **Replace the example address** in `src/config/site.ts` and delete `placeholder: true`
      (until then the site shows an "Example address — to be updated" label).
- [ ] Paste the Google Maps embed URL into `contact.mapEmbedUrl` (Google Maps → Share → Embed a map → copy the `src`).
- [ ] Set `VITE_SITE_URL` in `.env.production` once the domain exists (see "Domain" above).
- [x] Vision & Mission text approved by the owner (2026-11-25).
- [x] "OE" labels standardised to "OEM" (owner, 2026-11-25).
- [ ] Deploy — step-by-step guide in **`DEPLOYMENT.md`** (Cloudflare Pages, free).
- [ ] Answer the open questions in `product catalouge/catalogue-review.md`.
- [ ] Add social media links (`social` in `src/config/site.ts`) if wanted.
