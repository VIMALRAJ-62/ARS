import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { ImageFrame } from '@/components/ui/ImageFrame'
import { Tag } from '@/components/ui/Tag'
import { getCategory } from '@/data/categories'
import { productFitment, productSizes } from '@/data/products'
import { vehicleName } from '@/data/vehicles'
import type { Product, ProductVariant } from '@/types/catalogue'
import { cn } from '@/utils/cn'
import { whatsappHref } from '@/utils/contact'
import { absoluteUrl, productPath } from '@/utils/paths'

interface ProductCardProps {
  product: Product
  /** Size lines that matched the current search/filter (shown highlighted). */
  matches?: ProductVariant[] | null
}

const MAX_LIST = 4

/** "a, b, c +3 more" */
function preview(items: string[], max = MAX_LIST): string {
  if (items.length <= max) return items.join(', ')
  return `${items.slice(0, max).join(', ')} +${items.length - max} more`
}

function variantLabel(v: ProductVariant): string {
  const parts = [v.size, v.description].filter(Boolean).join(' — ')
  const fits = v.fitment?.length ? ` (${v.fitment.map(vehicleName).join(', ')})` : ''
  return parts + fits
}

function Spec({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-steel">{label}</dt>
      <dd className="mt-1 text-sm leading-snug text-muted">{children}</dd>
    </div>
  )
}

/** Catalogue card: verified sizes and fitment only — no prices, no cart. */
export function ProductCard({ product, matches }: ProductCardProps) {
  const category = getCategory(product.category)
  const href = productPath(product)
  const variants = product.variants ?? []
  // Summarise by size only when most lines have one; otherwise list the distinct item names
  // (e.g. Shield Clips, Common Items), so the card never implies sizes are the whole range.
  const sized = variants.filter((v) => v.size).length
  const sizes = sized > 0 && sized >= variants.length / 2 ? productSizes(product) : []
  const items = sizes.length === 0 ? [...new Set(variants.map((v) => v.description).filter((d): d is string => !!d))] : []
  const fitment = productFitment(product).map(vehicleName)
  const titleId = `product-${product.id}`
  const isIllustration = product.images[0]?.kind === 'illustration'

  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-card-hover"
    >
      <Link to={href} tabIndex={-1} aria-hidden="true" className="relative block">
        <ImageFrame
          src={product.images[0]?.src}
          srcSet={product.images[0]?.srcSet}
          // Card width per layout: 4 cols ≥1280, 3 cols ≥1024, 2 cols ≥640, else full width
          sizes="(min-width: 1280px) 280px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
          alt=""
          ratio="16/9"
          // Show the whole product photo (no cropping); placeholders fill the frame.
          fit={product.images[0] ? 'contain' : 'cover'}
          // Illustrations sit on their own background colour so the frame is seamless.
          className={cn('border-b border-line', isIllustration ? 'bg-illustration' : 'bg-white')}
          imgClassName={cn('transition-transform duration-500 group-hover:scale-105', isIllustration && 'p-0!')}
        />
        <Tag className="absolute left-3 top-3">{category.shortLabel ?? category.label}</Tag>
        {isIllustration && (
          <span className="absolute bottom-2 right-2 rounded-sm bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted">
            Illustration
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 id={titleId} className="text-[17px] font-semibold leading-snug">
          <Link to={href} className="text-ink hover:text-brand-strong">
            {product.name}
          </Link>
        </h3>

        <dl className="mt-4 space-y-3">
          {sizes.length > 0 && <Spec label="Available sizes">{preview(sizes)}</Spec>}
          {items.length > 0 && <Spec label="Available items">{preview(items, 3)}</Spec>}
          {sizes.length === 0 && items.length === 0 && product.availabilityNote && (
            <Spec label="Availability">{product.availabilityNote}</Spec>
          )}
          {fitment.length > 0 && <Spec label="Fits">{preview(fitment, 3)}</Spec>}
        </dl>

        {matches && matches.length > 0 && (
          <div className="mt-4 rounded-md border border-brand/30 bg-brand-tint px-3 py-2.5">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-brand-strong">
              {matches.length === 1 ? '1 matching item' : `${matches.length} matching items`}
            </p>
            <ul className="mt-1 space-y-0.5 text-[13px] leading-snug text-ink">
              {matches.slice(0, 3).map((m) => (
                <li key={m.raw}>{variantLabel(m)}</li>
              ))}
              {matches.length > 3 && <li className="text-muted">+{matches.length - 3} more</li>}
            </ul>
          </div>
        )}

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <Button to={href} variant="outline" size="sm" aria-label={`View details: ${product.name}`}>
            Details
          </Button>
          <Button
            href={whatsappHref({ productName: product.name, productId: product.id, categoryLabel: category.label, pageUrl: absoluteUrl(href) })}
            external
            size="sm"
            iconStart={<WhatsAppIcon />}
            aria-label={`Enquire about ${product.name} on WhatsApp (opens in a new tab)`}
          >
            Enquire
          </Button>
        </div>
      </div>
    </article>
  )
}
