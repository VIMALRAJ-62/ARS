import { useMemo, useState } from 'react'
import { useLocation, useParams } from 'react-router'
import { SearchX } from 'lucide-react'
import { Seo } from '@/components/layout/Seo'
import { CatalogueToolbar } from '@/components/products/CatalogueToolbar'
import { ProductCard } from '@/components/products/ProductCard'
import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { site } from '@/config/site'
import { categories, findCategoryBySlug } from '@/data/categories'
import { products, productsInCategory } from '@/data/products'
import { isVehicleId, vehicleName } from '@/data/vehicles'
import type { CategoryId, VehicleId } from '@/types/catalogue'
import { filterCatalogue, vehicleOptions } from '@/utils/catalogueSearch'
import { whatsappHref } from '@/utils/contact'
import { categoryPath, productsPath } from '@/utils/paths'
import { NotFoundPage } from './NotFoundPage'

const counts = Object.fromEntries(categories.map((c) => [c.id, productsInCategory(c.id).length])) as Record<CategoryId, number>

interface FilterState {
  query: string
  vehicle?: VehicleId
}

function readFilters(search: string): FilterState {
  const p = new URLSearchParams(search)
  const v = p.get('vehicle')
  return { query: p.get('q') ?? '', vehicle: isVehicleId(v) ? v : undefined }
}

function toSearch({ query, vehicle }: FilterState): string {
  const p = new URLSearchParams()
  if (query) p.set('q', query)
  if (vehicle) p.set('vehicle', vehicle)
  return p.toString()
}

/**
 * Search text and vehicle are held in component state (so fast typing is never
 * lost) and mirrored into the URL with history.replaceState, keeping results
 * shareable. Router navigations (links, back/forward) re-sync from the URL.
 */
function useFilterState() {
  const location = useLocation()
  const [filters, setFilters] = useState(() => readFilters(location.search))
  const [syncedKey, setSyncedKey] = useState(location.key)

  if (location.key !== syncedKey) {
    setSyncedKey(location.key)
    setFilters(readFilters(location.search))
  }

  const update = (patch: Partial<FilterState>) => {
    const next = { ...filters, ...patch }
    setFilters(next)
    const qs = toSearch(next)
    // Preserve the router's history.state so back/forward keep working.
    window.history.replaceState(window.history.state, '', `${location.pathname}${qs ? `?${qs}` : ''}`)
  }

  return [filters, update] as const
}

/** Product catalogue: /products and /products/:categorySlug (?q=…&vehicle=…). */
export function CataloguePage() {
  const { categorySlug } = useParams()
  const category = findCategoryBySlug(categorySlug)
  const [{ query, vehicle }, updateFilters] = useFilterState()

  const scope = useMemo(() => (category ? productsInCategory(category.id) : products), [category])
  const results = useMemo(
    () => filterCatalogue(products, { category: category?.id, query, vehicle }),
    [category, query, vehicle],
  )
  const options = useMemo(() => vehicleOptions(scope), [scope])

  if (categorySlug && !category) return <NotFoundPage />

  const filtered = Boolean(query || vehicle)
  const heading = category ? category.label : 'All Products'
  const emptyTerm = [query.trim() && `“${query.trim()}”`, vehicle && `for ${vehicleName(vehicle)}`].filter(Boolean).join(' ')

  return (
    <>
      <Seo
        title={category ? `${category.label} — Automotive ${category.label}` : 'Our Products'}
        description={
          category?.summary
            ? `${category.summary} Browse the ${site.name} catalogue and enquire on WhatsApp.`
            : `Browse the ${site.name} catalogue of automotive fasteners and hardware: washers, clips and pins, screws, nuts, bolts, kits and other two-wheeler components.`
        }
        path={category ? categoryPath(category) : productsPath}
      />

      <PageHero
        eyebrow="Automotive Fasteners & Hardware"
        title={
          category ? (
            category.label
          ) : (
            <>
              Our <span className="text-brand">Products</span>
            </>
          )
        }
        lead={
          category?.summary ??
          'Explore our range of automotive fasteners and hardware components, designed to meet diverse vehicle requirements.'
        }
        image="/images/home/hero-fasteners.webp"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: category ? productsPath : undefined },
          ...(category ? [{ label: category.label }] : []),
        ]}
      />

      <section aria-labelledby="results-title" className="bg-surface pb-20 pt-10 md:pt-14">
        <div className="container-site">
          <CatalogueToolbar
            activeCategory={category?.id}
            query={query}
            onQueryChange={(q) => updateFilters({ query: q })}
            vehicle={vehicle}
            onVehicleChange={(v) => updateFilters({ vehicle: v })}
            vehicleOptions={options}
            counts={counts}
            total={products.length}
            carryParams={toSearch({ query, vehicle })}
          />

          <div className="mt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 id="results-title" className="text-[26px] font-bold">
              {heading}
            </h2>
            <div className="flex items-center gap-4">
              <p aria-live="polite" aria-atomic="true" className="text-sm text-muted">
                Showing {results.length} of {products.length} products
              </p>
              {(filtered || category) && (
                <Button to={productsPath} variant="ghost" size="sm" preventScrollReset>
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          {results.length > 0 ? (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map(({ product, matches }) => (
                <li key={product.id}>
                  <ProductCard product={product} matches={matches} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-lg border border-line bg-white px-6 py-16 text-center shadow-card">
              <SearchX aria-hidden="true" className="mx-auto size-12 text-line-strong" strokeWidth={1.5} />
              <h3 className="mt-5 text-[26px] font-bold">No matching products found</h3>
              <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted">
                We couldn’t find anything {emptyTerm ? `for ${emptyTerm}` : ''} in {category ? category.label : 'the catalogue'}. Try a
                different name or size, or tell us what you need and we’ll help.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to={productsPath} variant="secondary" preventScrollReset>
                  Reset Filters
                </Button>
                <Button
                  href={whatsappHref({
                    requirement: [query.trim(), vehicle && `Vehicle: ${vehicleName(vehicle)}`, category && `Category: ${category.label}`]
                      .filter(Boolean)
                      .join('\n'),
                  })}
                  external
                  iconStart={<WhatsAppIcon />}
                >
                  Ask on WhatsApp
                </Button>
              </div>
            </div>
          )}

          <p className="mt-12 max-w-3xl text-xs leading-relaxed text-muted">
            Sizes and vehicle references are as listed in the {site.name} catalogue. Vehicle and manufacturer names are used only to
            indicate compatibility; all trademarks belong to their respective owners. Product photos will be added soon.
          </p>
        </div>
      </section>

      <CtaBand
        title="Can’t Find the Component You Need?"
        lead="Contact us with your requirements. Our team will help you find the right component."
      />
    </>
  )
}
