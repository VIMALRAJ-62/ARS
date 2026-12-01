import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Phone } from 'lucide-react'
import { JsonLd } from '@/components/layout/JsonLd'
import { Seo } from '@/components/layout/Seo'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductGallery } from '@/components/products/ProductGallery'
import { VariantTable } from '@/components/products/VariantTable'
import { CtaBand } from '@/components/sections/CtaBand'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { Tag } from '@/components/ui/Tag'
import { enquiryPath, site } from '@/config/site'
import { findCategoryBySlug, getCategory } from '@/data/categories'
import { getProduct, productFitment, productSizes } from '@/data/products'
import { vehicleName } from '@/data/vehicles'
import type { Product } from '@/types/catalogue'
import { telHref, whatsappHref } from '@/utils/contact'
import { absoluteUrl, categoryPath, productPath, productsPath } from '@/utils/paths'
import { NotFoundPage } from './NotFoundPage'

/** One factual sentence built only from catalogue data (used for meta description and JSON-LD). */
function describe(p: Product): string {
  const sizes = productSizes(p)
  const fits = productFitment(p).map(vehicleName)
  const parts = [`${p.name} from ${site.name}.`]
  if (sizes.length) parts.push(`Listed sizes: ${sizes.slice(0, 6).join(', ')}${sizes.length > 6 ? ' and more' : ''}.`)
  else if (p.availabilityNote) parts.push(`${p.availabilityNote}.`)
  if (fits.length) parts.push(`Fits ${fits.slice(0, 5).join(', ')}${fits.length > 5 ? ' and more' : ''}.`)
  parts.push('Enquire on WhatsApp or call our office.')
  return parts.join(' ')
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-4 border-t border-line py-3.5 first:border-t-0 sm:grid-cols-[150px_1fr]">
      <dt className="text-sm font-semibold text-steel">{label}</dt>
      <dd className="text-[15px] text-body">{children}</dd>
    </div>
  )
}

/** /products/:categorySlug/:productSlug */
export function ProductDetailPage() {
  const { categorySlug, productSlug } = useParams()
  const product = productSlug ? getProduct(productSlug) : undefined
  if (!product) return <NotFoundPage />

  const category = getCategory(product.category)
  // Wrong category in the URL → redirect to the canonical address.
  if (findCategoryBySlug(categorySlug)?.id !== product.category) return <Navigate to={productPath(product)} replace />

  const path = productPath(product)
  const sizes = productSizes(product)
  const fitment = productFitment(product)
  const lines = product.variants?.length ?? 0
  const related = (product.relatedIds ?? []).map(getProduct).filter((p): p is Product => !!p)
  const description = describe(product)
  const photos = product.images.filter((i) => i.kind !== 'illustration')
  const whatsapp = whatsappHref({ productName: product.name, productId: product.id, categoryLabel: category.label, pageUrl: absoluteUrl(path) })

  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: productsPath },
    { label: category.label, to: categoryPath(category) },
    { label: product.name },
  ]

  return (
    <>
      {/* Social preview uses the branded JPG: WhatsApp/Facebook don't reliably preview WebP product photos */}
      <Seo title={`${product.name} — ${category.label}`} description={description} path={path} />
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            item: absoluteUrl(c.to ?? path),
          })),
        }}
      />
      <JsonLd
        data={{
          '@type': 'Product',
          name: product.name,
          category: category.label,
          description,
          url: absoluteUrl(path),
          // Only real photos go to search engines, never illustrations
          ...(photos.length ? { image: photos.map((i) => absoluteUrl(i.src)) } : {}),
          ...(sizes.length ? { size: sizes.slice(0, 20).join(', ') } : {}),
        }}
      />

      <div className="border-b border-line bg-surface">
        <div className="container-site py-4">
          <Breadcrumbs items={crumbs} tone="light" />
        </div>
      </div>

      {/* Overview */}
      <section aria-labelledby="product-title" className="bg-white py-10 md:py-14">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <ProductGallery images={product.images} productName={product.name} />

          <div>
            <Tag>{category.label}</Tag>
            <h1 id="product-title" className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-bold leading-tight tracking-tight">
              {product.name}
            </h1>
            <p className="mt-3 text-lg text-muted">
              {lines > 0
                ? `${lines} ${lines === 1 ? 'item' : 'items'} listed in our catalogue${fitment.length ? `, for ${fitment.length} vehicle ${fitment.length === 1 ? 'model' : 'models'}` : ''}.`
                : (product.availabilityNote ?? 'Contact us for available sizes.')}
            </p>

            <dl className="mt-7 rounded-lg border border-line px-5">
              <Fact label="Category">
                <Link to={categoryPath(category)} className="font-medium text-brand-strong hover:underline">
                  {category.label}
                </Link>
              </Fact>
              {sizes.length > 0 && (
                <Fact label="Sizes listed">
                  {/* each size kept on one line ("13 × 40" never splits) */}
                  {sizes.slice(0, 8).map((s, i) => (
                    <span key={s}>
                      <span className="whitespace-nowrap">{s}</span>
                      {i < Math.min(sizes.length, 8) - 1 ? ', ' : ''}
                    </span>
                  ))}
                  {sizes.length > 8 && ` and ${sizes.length - 8} more — see the table below`}
                </Fact>
              )}
              {product.specs?.map((s) => (
                <Fact key={s.label} label={s.label}>
                  {s.value}
                </Fact>
              ))}
              {product.availabilityNote && <Fact label="Availability">{product.availabilityNote}</Fact>}
              {fitment.length > 0 && (
                <Fact label="Fits">
                  <ul className="flex flex-wrap gap-1.5">
                    {fitment.map((f) => (
                      <li key={f}>
                        <Link
                          to={`${productsPath}?vehicle=${f}`}
                          className="inline-flex rounded-sm bg-surface px-2 py-0.5 text-sm font-medium text-steel hover:bg-brand-tint hover:text-brand-strong"
                        >
                          {vehicleName(f)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Fact>
              )}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={`${enquiryPath}?product=${encodeURIComponent(product.id)}`} size="lg" arrow className="max-sm:w-full">
                Request a Quote
              </Button>
              <Button href={whatsapp} external size="lg" variant="whatsapp" iconStart={<WhatsAppIcon />} className="max-sm:w-full">
                WhatsApp Enquiry
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              <span>Mention the size, vehicle model and quantity you need.</span>
              <a href={telHref()} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand-strong">
                <Phone aria-hidden="true" className="size-4" />
                Call the office: {site.contact.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Sizes & fitment */}
      <section aria-labelledby="sizes-title" className="bg-surface py-12 md:py-16">
        <div className="container-site">
          <h2 id="sizes-title" className="text-[clamp(1.5rem,3vw,1.875rem)] font-bold">
            Available sizes &amp; items
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            As listed in the {site.name} catalogue. Tap <strong className="font-semibold text-ink">Enquire</strong> on a line to
            ask about that exact item on WhatsApp.
          </p>
          <div className="mt-7">
            {lines > 0 ? (
              <VariantTable product={product} />
            ) : (
              <div className="rounded-lg border border-line bg-white px-6 py-8">
                <p className="text-lg font-semibold text-ink">{product.availabilityNote ?? 'Sizes available on request.'}</p>
                <p className="mt-2 text-muted">Tell us the size or vehicle model you need.</p>
                <div className="mt-5">
                  <Button href={whatsapp} external variant="whatsapp" iconStart={<WhatsAppIcon />}>
                    Ask about sizes on WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">
            Vehicle and manufacturer names are used only to indicate compatibility; all trademarks belong to their respective owners.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-white py-12 md:py-16">
          <div className="container-site">
            <h2 id="related-title" className="text-[clamp(1.5rem,3vw,1.875rem)] font-bold">
              Related products
            </h2>
            <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title="Need a Size That Isn’t Listed?"
        lead="Many items are available in all sizes. Send us your requirement and vehicle model."
      />
    </>
  )
}
