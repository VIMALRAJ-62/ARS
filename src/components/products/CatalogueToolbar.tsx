import { useId } from 'react'
import { Link } from 'react-router'
import { ChevronDown, Search, X } from 'lucide-react'
import { categories } from '@/data/categories'
import type { CategoryId, VehicleId } from '@/types/catalogue'
import { cn } from '@/utils/cn'
import { categoryPath, productsPath } from '@/utils/paths'

interface CatalogueToolbarProps {
  activeCategory?: CategoryId
  query: string
  onQueryChange: (q: string) => void
  vehicle?: VehicleId
  onVehicleChange: (v: VehicleId | undefined) => void
  vehicleOptions: { id: VehicleId; label: string; count: number }[]
  /** Product count per category (static totals, as in the design). */
  counts: Record<CategoryId, number>
  total: number
  /** Query string (without "?") to carry search/vehicle across category links. */
  carryParams: string
}

function Chip({ to, label, count, active }: { to: string; label: string; count: number; active: boolean }) {
  return (
    <li className="shrink-0">
      <Link
        to={to}
        preventScrollReset
        aria-current={active ? 'page' : undefined}
        className={cn(
          'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold transition-colors',
          active
            ? 'border-navy bg-navy text-white'
            : 'border-line bg-surface text-steel hover:border-line-strong hover:bg-white hover:text-ink',
        )}
      >
        {label}
        <span
          className={cn(
            'rounded-full px-1.5 py-0.5 text-[11px] leading-none',
            active ? 'bg-white/15 text-white' : 'bg-white text-muted',
          )}
        >
          {count}
        </span>
      </Link>
    </li>
  )
}

/** Search box, vehicle filter and category chips (design: ars-products-page.svg › Toolbar). */
export function CatalogueToolbar({
  activeCategory,
  query,
  onQueryChange,
  vehicle,
  onVehicleChange,
  vehicleOptions,
  counts,
  total,
  carryParams,
}: CatalogueToolbarProps) {
  const searchId = useId()
  const vehicleId = useId()
  const suffix = carryParams ? `?${carryParams}` : ''

  return (
    <div className="rounded-lg border border-line bg-white p-4 shadow-card md:p-5">
      <div className="grid gap-3 md:grid-cols-[1fr_260px]">
        <div role="search" className="relative">
          <label htmlFor={searchId} className="sr-only">
            Search products by name, size or vehicle
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            // Short enough to fit at 320px; the full instruction is in the (screen-reader) label.
            placeholder="Try “collar”, “13mm” or “Pulsar”"
            autoComplete="off"
            enterKeyHint="search"
            className="h-13 w-full rounded-md border-2 border-line bg-surface pl-12 pr-12 text-base font-medium text-ink placeholder:font-normal placeholder:text-muted focus:border-navy focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-line hover:text-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
        </div>

        <div className="relative">
          <label htmlFor={vehicleId} className="sr-only">
            Filter by vehicle
          </label>
          <select
            id={vehicleId}
            value={vehicle ?? ''}
            onChange={(e) => onVehicleChange((e.target.value || undefined) as VehicleId | undefined)}
            className={cn(
              'h-13 w-full cursor-pointer appearance-none rounded-md border-2 bg-surface pl-4 pr-10 text-[15px] font-medium focus:border-navy focus:bg-white focus:outline-none',
              vehicle ? 'border-navy text-ink' : 'border-line text-muted',
            )}
          >
            <option value="">All vehicles</option>
            {vehicleOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label} ({o.count})
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <nav aria-label="Product categories" className="relative mt-4">
        {/* Scrolls horizontally on small screens, wraps on large ones (as in the mobile/tablet designs) */}
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:thin] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
          <Chip to={`${productsPath}${suffix}`} label="All" count={total} active={!activeCategory} />
          {categories.map((c) => (
            <Chip
              key={c.id}
              to={`${categoryPath(c)}${suffix}`}
              label={c.label}
              count={counts[c.id]}
              active={activeCategory === c.id}
            />
          ))}
        </ul>
      </nav>
    </div>
  )
}
