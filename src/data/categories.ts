import type { Category, CategoryId } from '@/types/catalogue'

/**
 * Product categories — order here is the order shown in menus and filters.
 *
 * Labels come from the approved products page design.
 * Summaries exist only for the four categories described in the homepage
 * design; the others are intentionally left blank until ARS supplies copy.
 */
export const categories: Category[] = [
  {
    id: 'washers',
    slug: 'washers',
    label: 'Washers',
    summary: 'Aluminium, copper, plate and spring washers.',
    featured: true,
    // Illustrative image from the homepage design — replace with an ARS photo when available.
    image: { src: '/images/categories/washers.webp', alt: 'Assorted steel and copper washers', width: 250, height: 106, verified: false },
    source: { kind: 'design', ref: 'ars-bolts-nuts-home.svg' },
  },
  {
    id: 'clips',
    slug: 'clips-and-pins',
    label: 'Clips & Pins',
    shortLabel: 'Clips & Pins',
    source: { kind: 'design', ref: 'ars-products-page.svg' },
  },
  {
    id: 'screws',
    slug: 'screws',
    label: 'Screws',
    summary: 'Yoke screws, metal screws and specialised screws.',
    featured: true,
    image: { src: '/images/categories/screws.webp', alt: 'Phillips head screws', width: 250, height: 106, verified: false },
    source: { kind: 'design', ref: 'ars-bolts-nuts-home.svg' },
  },
  {
    id: 'nuts',
    slug: 'nuts',
    label: 'Nuts',
    summary: 'Collar nuts, fiber lock nuts and cap nuts.',
    featured: true,
    image: { src: '/images/categories/nuts.webp', alt: 'Hex nuts and nylon-insert lock nuts', width: 250, height: 106, verified: false },
    source: { kind: 'design', ref: 'ars-bolts-nuts-home.svg' },
  },
  {
    id: 'bolts',
    slug: 'bolts',
    label: 'Bolts',
    summary: 'Automotive bolts in multiple specifications.',
    featured: true,
    image: { src: '/images/categories/bolts.webp', alt: 'Hex head bolts', width: 250, height: 106, verified: false },
    source: { kind: 'design', ref: 'ars-bolts-nuts-home.svg' },
  },
  {
    id: 'kits',
    slug: 'sets-and-kits',
    label: 'Sets & Special Kits',
    shortLabel: 'Sets & Kits',
    source: { kind: 'design', ref: 'ars-products-page.svg' },
  },
  {
    id: 'other',
    slug: 'other-components',
    label: 'Other Components',
    source: { kind: 'design', ref: 'ars-products-page.svg' },
  },
]

const byId = new Map(categories.map((c) => [c.id, c]))
const bySlug = new Map(categories.map((c) => [c.slug, c]))

export function getCategory(id: CategoryId): Category {
  const category = byId.get(id)
  if (!category) throw new Error(`Unknown category id: ${id}`)
  return category
}

export function findCategoryBySlug(slug: string | undefined): Category | undefined {
  return slug ? bySlug.get(slug) : undefined
}

/** Homepage order follows the design: Washers, Nuts, Bolts, Screws. */
export const featuredCategories: Category[] = (['washers', 'nuts', 'bolts', 'screws'] as const).map(getCategory)
