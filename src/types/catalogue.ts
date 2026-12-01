/**
 * Catalogue data model.
 *
 * Only populate a field when the supplied catalogue supports it. Optional
 * fields left undefined are hidden by the UI (no empty spec rows, no
 * filters for attributes that do not exist).
 */

/** Where a piece of data came from — lets us tell verified data from demo data. */
export interface DataSource {
  /** 'catalogue' = taken from ARS's own catalogue; 'demo' = temporary placeholder. */
  kind: 'catalogue' | 'design' | 'demo'
  /** Human-readable reference, e.g. 'ARS BOLTS & NUTS ppt.pptx, slide 13'. */
  ref?: string
}

export interface ProductImage {
  /** Path under /public, e.g. '/images/products/collar-nut-1.webp'. Largest available size. */
  src: string
  /** Responsive sources, e.g. '/a-600.webp 600w, /a-1200.webp 1200w' (set by the photo script). */
  srcSet?: string
  alt: string
  width?: number
  height?: number
  /** true only for photographs confirmed as ARS's own products. */
  verified: boolean
  /** 'illustration' = drawn representative image (labelled on the site); default 'photo'. */
  kind?: 'photo' | 'illustration'
}

export interface CategoryImage {
  src: string
  alt: string
  width: number
  height: number
  /** false = illustrative image from the design files, not a photo of ARS stock. */
  verified: boolean
}

export interface Category {
  /** Stable identifier used in product records. */
  id: CategoryId
  /** URL segment: /products/<slug> */
  slug: string
  /** Full label, e.g. 'Sets & Special Kits'. */
  label: string
  /** Short label for chips and menus, e.g. 'Kits'. Defaults to label. */
  shortLabel?: string
  /** Card blurb. Only set when verified (homepage design or catalogue). */
  summary?: string
  image?: CategoryImage
  /** Shown on the homepage "Explore Our Products" section. */
  featured?: boolean
  source: DataSource
}

export type CategoryId = 'washers' | 'clips' | 'screws' | 'nuts' | 'bolts' | 'kits' | 'other'

/** One orderable size / fitment line inside a product family. */
export interface ProductVariant {
  /** Size as listed in the catalogue, normalised for display (e.g. '10 × 20', '13 mm', '15 A'). */
  size?: string
  /** Descriptive name of the variant, spelling-corrected (e.g. 'Gear lever bolt (OE)'). */
  description?: string
  /** Vehicle models the variant fits, as stated in the catalogue (see data/vehicles.ts). */
  fitment?: VehicleId[]
  /** Exact catalogue wording this line was derived from — kept for traceability, never displayed. */
  raw: string
  /** Open question for ARS when the catalogue wording could not be confidently interpreted. */
  review?: string
}

export type VehicleId =
  | 'activa'
  | 'apache'
  | 'bajaj'
  | 'ct-100'
  | 'discover'
  | 'jupiter'
  | 'kinetic-honda'
  | 'maestro'
  | 'passion-pro'
  | 'pulsar'
  | 'royal-enfield'
  | 'rx-100'
  | 'scooty-pep'
  | 'shine'
  | 'splendor'
  | 'suzuki'
  | 'szr'
  | 'tvs'
  | 'unicorn'
  | 'xl-super'
  | 'yamaha'
  | 'yamaha-fz'
  | 'yamaha-ray'

export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: string
  slug: string
  name: string
  category: CategoryId
  subcategory?: string
  /** Short card description (1–2 sentences). Only from verified sources. */
  summary?: string
  description?: string
  images: ProductImage[]
  material?: string
  grade?: string
  finish?: string
  threadType?: string
  /** Size / fitment lines. Product-level sizes and fitment are derived from these. */
  variants?: ProductVariant[]
  specs?: ProductSpec[]
  /** Vehicle models / applications, as stated in the catalogue. */
  applications?: string[]
  /** Catalogue note such as 'Available in all sizes'. */
  availabilityNote?: string
  relatedIds?: string[]
  source: DataSource
}
