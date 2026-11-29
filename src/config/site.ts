/**
 * SITE CONFIGURATION — single source of truth for company details.
 *
 * Components must read business information from here, never hard-code it.
 * Fields set to `undefined` are NOT YET VERIFIED: components hide anything
 * that is undefined, so nothing unconfirmed is ever shown on the site.
 */

export interface SocialLinks {
  facebook?: string
  instagram?: string
  youtube?: string
  linkedin?: string
}

export interface SiteConfig {
  /** Trading/brand name shown across the site. */
  name: string
  /** First word of `name`, rendered in white beside the logo emblem. */
  nameLead: string
  /** Remainder of `name`, rendered in brand orange. */
  nameTail: string
  /** Name printed inside the uploaded logo artwork. */
  logoName: string
  tagline: string
  footerStrapline: string
  /** Short description used in the footer and as the default meta description. */
  description: string
  /** Production URL, e.g. 'https://www.example.com' — needed for canonical URLs, sitemap and Open Graph. */
  url?: string
  locale: string
  /** GST identification number, shown in the footer. */
  gstin?: string
  contact: {
    /** Office phone, E.164 format. The only number published on the site (owner's instruction). */
    phoneE164: string
    phoneDisplay: string
    /** WhatsApp number in E.164; the brief specifies the verified business phone. */
    whatsappE164: string
    email?: string
    address?: {
      line1: string
      line2?: string
      city: string
      state: string
      postalCode: string
      country: string
      /**
       * true = example address, not the real one. The site labels it "Example address"
       * and leaves it out of structured data. Remove once the real address is entered.
       */
      placeholder?: boolean
    }
    /** e.g. [{ days: 'Mon–Sat', hours: '9:30 am – 7:00 pm' }] */
    hours?: { days: string; hours: string }[]
    /** schema.org openingHours, e.g. 'Mo-Su 00:00-23:59'. */
    openingHoursSpec?: string
    /** Google Maps embed URL (Share → Embed a map → copy the src). Empty = "map coming soon" panel. */
    mapEmbedUrl?: string
  }
  social: SocialLinks
  /** Shown in the footer copyright line. */
  foundingYear?: number
  /** Founders, as named by the owner. */
  founders: string[]
  /** Managing directors shown on the About page (owner-supplied photo). No personal phone numbers. */
  leadership: { name: string; role: string; photo: { src400: string; src640: string } }[]
  /** Who ARS supplies, as stated by the owner. */
  customers: string[]
}

export const site: SiteConfig = {
  // Business name confirmed by the owner on 2026-11-25 to match the logo artwork.
  // (Earlier designs and the catalogue used "ARS BOLTS & NUTS".)
  name: 'ARS TRADERS',
  nameLead: 'ARS',
  nameTail: 'TRADERS',
  logoName: 'ARS TRADERS',
  tagline: 'LIVE & LET LIVE',
  footerStrapline: 'Built for Performance | Driven by Quality',
  description:
    'Automotive fasteners and hardware components — washers, clips and pins, screws, nuts, bolts, kits and other two-wheeler components.',
  // Set VITE_SITE_URL in .env.production once a domain exists (see .env.example).
  // Enables canonical URLs, absolute Open Graph image URLs and sitemap.xml.
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || undefined,
  locale: 'en_IN',
  // From ARSTraders.pdf p. 1; owner approved showing it in the footer (2026-11-25).
  gstin: '33DFDPR2213R1Z7',
  contact: {
    // Office number only — personal numbers in the catalogue are intentionally NOT published.
    phoneE164: '+919445683806',
    phoneDisplay: '+91 94456 83806',
    whatsappE164: '+919445683806',
    email: 'arstraders@gmail.com',
    // TODO(owner): EXAMPLE ADDRESS requested by the owner on 2026-11-25 until the real one is
    // provided. Replace every line and delete `placeholder: true`.
    address: {
      line1: 'No. 12, Example Street',
      line2: 'Example Area',
      city: 'Example City',
      state: 'Tamil Nadu',
      postalCode: '600 000',
      country: 'India',
      placeholder: true,
    },
    hours: [{ days: 'Monday – Sunday', hours: 'Open 24 hours' }],
    openingHoursSpec: 'Mo-Su 00:00-23:59',
    // Left empty on purpose (owner, 2026-11-25): paste the Google Maps embed URL here later.
    mapEmbedUrl: undefined,
  },
  social: {},
  foundingYear: undefined,
  founders: ['Sriman', 'Ram'],
  // Owner, 2026-11-29: both are Managing Directors. Photo: Assets/team/managing-directors-original.jpg
  // (left = Ram, right = Sriman, confirmed by the owner), cropped into the files below.
  leadership: [
    { name: 'Ram', role: 'Managing Director', photo: { src400: '/images/team/ram-400.webp', src640: '/images/team/ram-640.webp' } },
    {
      name: 'Sriman',
      role: 'Managing Director',
      photo: { src400: '/images/team/sriman-400.webp', src640: '/images/team/sriman-640.webp' },
    },
  ],
  customers: ['Shops', 'Dealers', 'Other buyers'],
}

/** Primary navigation. Product categories are injected from data/categories.ts. */
export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products', hasCategoryMenu: true },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export const enquiryPath = '/enquiry'
