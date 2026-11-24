# ARS TRADERS — Website

Catalogue and enquiry website for automotive fasteners and hardware.
React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router · Lucide icons.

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
| `npm run build`   | Type-check, then production build into `dist/`   |
| `npm run preview` | Serve the production build locally               |
| `npm run lint`    | ESLint                                           |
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

### Adding a product photo
1. Save the image (WebP preferred, ≥ 800 px wide) to `public/images/products/`.
2. Add it to the product's `images` array in `src/data/products.ts`
   with descriptive `alt` text and `verified: true` if it is ARS's own photo.
Products without a photo automatically show a "Product photo coming soon" placeholder.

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
- [ ] Set `url` (the live domain) in `src/config/site.ts` — enables canonical URLs and sitemap.
- [ ] Approve or edit the Vision & Mission text in `src/pages/AboutPage.tsx`.
- [ ] Answer the open questions in `product catalouge/catalogue-review.md`.
- [ ] Add social media links (`social` in `src/config/site.ts`) if wanted.
