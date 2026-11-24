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
    }
    /** e.g. [{ days: 'Mon–Sat', hours: '9:30 am – 7:00 pm' }] */
    hours?: { days: string; hours: string }[]
    mapEmbedUrl?: string
  }
  social: SocialLinks
  /** Shown in the footer copyright line. */
  foundingYear?: number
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
  url: undefined,
  locale: 'en_IN',
  // From ARSTraders.pdf p. 1; owner approved showing it in the footer (2026-11-25).
  gstin: '33DFDPR2213R1Z7',
  contact: {
    // Office number only — personal numbers in the catalogue are intentionally NOT published.
    phoneE164: '+919445683806',
    phoneDisplay: '+91 94456 83806',
    whatsappE164: '+919445683806',
    email: undefined,
    address: undefined,
    hours: undefined,
    mapEmbedUrl: undefined,
  },
  social: {},
  foundingYear: undefined,
}

/** Primary navigation. Product categories are injected from data/categories.ts. */
export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products', hasCategoryMenu: true },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export const enquiryPath = '/enquiry'
