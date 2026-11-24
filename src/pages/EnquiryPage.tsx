import { Link, useSearchParams } from 'react-router'
import { Check } from 'lucide-react'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { Seo } from '@/components/layout/Seo'
import { ContactDetails } from '@/components/sections/ContactDetails'
import { PageHero } from '@/components/sections/PageHero'
import { Tag } from '@/components/ui/Tag'
import { enquiryPath, site } from '@/config/site'
import { getCategory } from '@/data/categories'
import { getProduct } from '@/data/products'
import { productPath } from '@/utils/paths'

const tips = ['Product name or size (e.g. 13 × 30)', 'Vehicle model (e.g. Pulsar, Activa)', 'Quantity you need', 'Your shop or company name']

/** /enquiry?product=<id> — Request a Quote / product enquiry. */
export function EnquiryPage() {
  const [params] = useSearchParams()
  const product = getProduct(params.get('product') ?? '')

  return (
    <>
      <Seo
        title={product ? `Request a Quote — ${product.name}` : 'Request a Quote'}
        description={`Request a quote from ${site.name} for automotive fasteners and hardware. Send your requirement on WhatsApp or by email.`}
        path={enquiryPath}
      />

      <PageHero
        eyebrow="Product enquiry"
        title={
          <>
            Request a <span className="text-brand">Quote</span>
          </>
        }
        lead="Tell us the parts, sizes and quantities you need. Your enquiry is sent on WhatsApp or by email."
        image="/images/home/hero-fasteners.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]}
      />

      <section aria-label="Enquiry form" className="bg-surface py-12 md:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-12">
          <div className="rounded-lg border border-line bg-white p-5 shadow-card sm:p-8">
            {product && (
              <div className="mb-6 flex flex-wrap items-center gap-3 rounded-md border border-line bg-surface px-4 py-3">
                <Tag>{getCategory(product.category).shortLabel ?? getCategory(product.category).label}</Tag>
                <p className="text-[15px]">
                  Enquiring about{' '}
                  <Link to={productPath(product)} className="font-semibold text-ink underline-offset-4 hover:text-brand-strong hover:underline">
                    {product.name}
                  </Link>
                </p>
              </div>
            )}
            <h2 className="text-2xl font-bold">Your requirement</h2>
            <p className="mb-6 mt-2 text-muted">
              Fields marked{' '}
              <span className="text-brand-strong" aria-hidden="true">
                *
              </span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>
            {/* Re-mount when the product changes so the selection follows the URL */}
            <EnquiryForm key={product?.id ?? 'none'} initialProductId={product?.id} />
          </div>

          <aside aria-label="Helpful information" className="space-y-8">
            <div>
              <h2 className="text-lg font-bold">What to include</h2>
              <ul className="mt-4 space-y-2.5">
                {tips.map((t) => (
                  <li key={t} className="flex gap-2.5 text-[15px] text-body">
                    <Check aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-success" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold">Prefer to contact us directly?</h2>
              <div className="mt-4">
                <ContactDetails />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
