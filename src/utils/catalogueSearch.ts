import { getCategory } from '@/data/categories'
import { vehicleName } from '@/data/vehicles'
import type { CategoryId, Product, ProductVariant, VehicleId } from '@/types/catalogue'

/**
 * Normalises text so that "13 mm", "13mm", "13*20", "13 x 20" and "13 × 20"
 * all compare equal, and punctuation (&, /, -, brackets) is ignored.
 */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/[×*]/g, 'x')
    .replace(/(\d)\s*x\s*(\d)/g, '$1x$2')
    .replace(/(\d)\s*mm\b/g, '$1mm')
    .replace(/(\d)\s*(?:amps?|a)\b/g, '$1a')
    .replace(/[^a-z0-9.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenise(query: string): string[] {
  return normalise(query).split(' ').filter(Boolean)
}

/** Extra search terms for a size: "13 × 20" also answers to "13mm"; "10 A" to "10amp". */
function sizeAliases(size: string): string {
  const n = normalise(size)
  const lead = n.match(/^(\d+(?:\.\d+)?)/)?.[1]
  return lead ? `${n} ${lead}mm` : n
}

interface IndexedProduct {
  product: Product
  /** Product-level text: name, category, notes, specs (plus a no-space copy of the name, e.g. "oring"). */
  base: string
  variants: { variant: ProductVariant; text: string }[]
}

function indexProduct(p: Product): IndexedProduct {
  const base = normalise(
    [
      p.name,
      p.name.replace(/[^a-z0-9]/gi, ''),
      getCategory(p.category).label,
      p.availabilityNote ?? '',
      ...(p.specs?.map((s) => `${s.label} ${s.value}`) ?? []),
    ].join(' '),
  )
  const variants = (p.variants ?? []).map((variant) => ({
    variant,
    text: normalise(
      [
        variant.size ? sizeAliases(variant.size) : '',
        variant.description ?? '',
        ...(variant.fitment?.map(vehicleName) ?? []),
      ].join(' '),
    ),
  }))
  return { product: p, base, variants }
}

const indexCache = new WeakMap<Product, IndexedProduct>()
function indexed(p: Product): IndexedProduct {
  let entry = indexCache.get(p)
  if (!entry) {
    entry = indexProduct(p)
    indexCache.set(p, entry)
  }
  return entry
}

export interface CatalogueFilters {
  category?: CategoryId
  query?: string
  vehicle?: VehicleId
}

export interface CatalogueResult {
  product: Product
  /**
   * Size lines that explain the match. `null` when the product matched as a
   * whole (e.g. by its name or category) and no specific line needs highlighting.
   */
  matches: ProductVariant[] | null
}

const containsAll = (haystack: string, tokens: string[]) => tokens.every((t) => haystack.includes(t))

/**
 * Filters products. A product matches when:
 * - it is in the selected category (if any), and
 * - the query tokens are all found in its own text, or all found together
 *   with one of its size lines (so "pulsar 13x30" needs a line that is both), and
 * - with a vehicle selected, at least one size line fits that vehicle.
 */
export function filterCatalogue(all: Product[], { category, query = '', vehicle }: CatalogueFilters): CatalogueResult[] {
  const tokens = tokenise(query)
  const results: CatalogueResult[] = []

  for (const p of all) {
    if (category && p.category !== category) continue
    const { base, variants } = indexed(p)
    const productLevelHit = tokens.length === 0 || containsAll(base, tokens)

    if (!vehicle) {
      if (productLevelHit) {
        results.push({ product: p, matches: null })
        continue
      }
      const hits = variants.filter((v) => containsAll(`${base} ${v.text}`, tokens)).map((v) => v.variant)
      if (hits.length) results.push({ product: p, matches: hits })
      continue
    }

    const fitting = variants.filter((v) => v.variant.fitment?.includes(vehicle))
    const hits = productLevelHit ? fitting : fitting.filter((v) => containsAll(`${base} ${v.text}`, tokens))
    if (hits.length) results.push({ product: p, matches: hits.map((v) => v.variant) })
  }

  return results
}

/** Vehicles referenced by the given products, with how many products fit each. */
export function vehicleOptions(all: Product[]): { id: VehicleId; label: string; count: number }[] {
  const counts = new Map<VehicleId, number>()
  for (const p of all) {
    const fits = new Set(p.variants?.flatMap((v) => v.fitment ?? []))
    for (const id of fits) counts.set(id, (counts.get(id) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([id, count]) => ({ id, label: vehicleName(id), count }))
    .sort((a, b) => a.label.localeCompare(b.label))
}
