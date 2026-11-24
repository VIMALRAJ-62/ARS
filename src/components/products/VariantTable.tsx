import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Search, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { vehicleName } from '@/data/vehicles'
import type { Product, ProductVariant } from '@/types/catalogue'
import { normalise } from '@/utils/catalogueSearch'
import { whatsappHref } from '@/utils/contact'
import { absoluteUrl, productPath, productsPath } from '@/utils/paths'

/** Show the filter box only for long lists. */
const FILTER_THRESHOLD = 8

function lineLabel(v: ProductVariant): string {
  const fits = v.fitment?.length ? ` (${v.fitment.map(vehicleName).join(', ')})` : ''
  return [v.size, v.description].filter(Boolean).join(' — ') + fits
}

/**
 * Sizes / items / fitment for one product, with a per-line WhatsApp enquiry.
 * Columns with no data are omitted. Below `md` each row becomes a stacked card.
 */
export function VariantTable({ product }: { product: Product }) {
  const variants = useMemo(() => product.variants ?? [], [product])
  const [filter, setFilter] = useState('')
  const inputId = useId()

  const hasSize = variants.some((v) => v.size)
  const hasItem = variants.some((v) => v.description)
  const hasFits = variants.some((v) => v.fitment?.length)

  const tokens = normalise(filter).split(' ').filter(Boolean)
  const rows = tokens.length
    ? variants.filter((v) => {
        const text = normalise([v.size, v.description, ...(v.fitment ?? []).map(vehicleName)].join(' '))
        return tokens.every((t) => text.includes(t))
      })
    : variants

  const pageUrl = absoluteUrl(productPath(product))
  const cell = 'px-4 py-3 align-middle max-md:flex max-md:gap-3 max-md:px-0 max-md:py-1'
  const label =
    'max-md:before:w-16 max-md:before:shrink-0 max-md:before:text-[11px] max-md:before:font-bold max-md:before:uppercase max-md:before:tracking-[0.06em] max-md:before:text-steel max-md:before:content-[attr(data-label)] max-md:before:pt-0.5'

  return (
    <div>
      {variants.length > FILTER_THRESHOLD && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="relative w-full max-w-sm">
            <label htmlFor={inputId} className="sr-only">
              Filter sizes, items or vehicles
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-muted" />
            <input
              id={inputId}
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter: size, item or vehicle"
              autoComplete="off"
              className="h-11 w-full rounded-md border-2 border-line bg-white pl-10 pr-10 text-[15px] text-ink placeholder:text-muted focus:border-navy focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {filter && (
              <button
                type="button"
                onClick={() => setFilter('')}
                aria-label="Clear filter"
                className="absolute right-1.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded text-muted hover:bg-line hover:text-ink"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
          <p aria-live="polite" className="text-sm text-muted">
            Showing {rows.length} of {variants.length}
          </p>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-line bg-white max-md:border-0 max-md:bg-transparent">
        <table className="w-full border-collapse text-left text-[15px] max-md:block">
          <caption className="sr-only">Available sizes and items for {product.name}</caption>
          <thead className="bg-navy text-[12px] uppercase tracking-[0.06em] text-white max-md:sr-only">
            <tr>
              {hasSize && <th scope="col" className="px-4 py-3 font-semibold">Size</th>}
              {hasItem && <th scope="col" className="px-4 py-3 font-semibold">Item</th>}
              {hasFits && <th scope="col" className="px-4 py-3 font-semibold">Fits</th>}
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                <span className="sr-only">Enquire</span>
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block max-md:space-y-3">
            {rows.map((v) => (
              <tr
                key={v.raw}
                className="border-t border-line odd:bg-white even:bg-surface/60 max-md:block max-md:rounded-lg max-md:border max-md:bg-white! max-md:p-4 max-md:shadow-card"
              >
                {hasSize && (
                  <td data-label="Size" className={`${cell} ${label} whitespace-nowrap font-semibold text-ink`}>
                    {v.size ?? '—'}
                  </td>
                )}
                {hasItem && (
                  <td data-label="Item" className={`${cell} ${label} text-body`}>
                    {v.description ?? '—'}
                  </td>
                )}
                {hasFits && (
                  <td data-label="Fits" className={`${cell} ${label}`}>
                    {v.fitment?.length ? (
                      <ul className="flex flex-wrap gap-1.5">
                        {v.fitment.map((f) => (
                          <li key={f}>
                            <Link
                              to={`${productsPath}?vehicle=${f}`}
                              className="inline-flex rounded-sm bg-surface px-2 py-0.5 text-[13px] font-medium text-steel hover:bg-brand-tint hover:text-brand-strong max-md:bg-surface"
                            >
                              {vehicleName(f)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                )}
                <td className="px-4 py-2.5 text-right align-middle max-md:mt-3 max-md:block max-md:p-0 max-md:text-left">
                  <a
                    href={whatsappHref({ productName: product.name, productId: product.id, item: lineLabel(v), pageUrl })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire on WhatsApp: ${product.name}, ${lineLabel(v)} (opens in a new tab)`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-[13px] font-semibold text-whatsapp transition-colors hover:border-whatsapp hover:bg-whatsapp hover:text-white"
                  >
                    <WhatsAppIcon className="size-4" />
                    Enquire
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="px-4 py-8 text-center text-muted">
            No lines match “{filter}”.{' '}
            <button type="button" onClick={() => setFilter('')} className="font-semibold text-brand-strong underline">
              Clear filter
            </button>
          </p>
        )}
      </div>
    </div>
  )
}
