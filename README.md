# ARS BOLTS & NUTS — Website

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

During development, `/styleguide` shows every design token and UI component.
It is not included in production builds.

## Where things live

```
src/
  config/site.ts        Company name, phone, WhatsApp, email, address, hours, socials, nav
  data/categories.ts    Product categories (order = menu/filter order)
  data/products.ts      Product catalogue (Phase 3)
  types/catalogue.ts    Data model for categories and products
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

### Adding a product photo
1. Save the image (WebP preferred, ≥ 800 px wide) to `public/images/products/`.
2. Add it to the product's `images` array in `src/data/products.ts`
   with descriptive `alt` text and `verified: true` if it is ARS's own photo.
Products without a photo automatically show a "Product photo coming soon" placeholder.

## Data integrity rules
- Only information supplied by ARS is published. No invented specifications,
  grades, standards, prices, stock levels, certifications or company history.
- Every category/product records its `source` (catalogue slide, design file, or demo).

## Open items
- Enquiry form delivery (email service) — deferred; WhatsApp and phone are live.
- Company email, address, business hours, social links, domain.
- Confirm business name: logo artwork reads "ARS TRADERS"; site uses "ARS BOLTS & NUTS".
