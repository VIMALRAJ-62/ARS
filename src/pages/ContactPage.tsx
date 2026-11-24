import { MapPin } from 'lucide-react'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { JsonLd } from '@/components/layout/JsonLd'
import { Seo } from '@/components/layout/Seo'
import { ContactDetails } from '@/components/sections/ContactDetails'
import { PageHero } from '@/components/sections/PageHero'
import { PostalAddress } from '@/components/ui/PostalAddress'
import { site } from '@/config/site'
import { organizationJsonLd } from '@/utils/structuredData'

/** Google Map embed, or a clearly labelled empty panel until the embed URL is configured. */
function MapPanel() {
  const { mapEmbedUrl } = site.contact
  if (mapEmbedUrl) {
    return (
      <iframe
        src={mapEmbedUrl}
        title={`Map showing the location of ${site.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[16/7] w-full rounded-lg border border-line max-md:aspect-[4/3]"
      />
    )
  }
  return (
    <div className="flex aspect-[16/7] w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-line-strong bg-surface-2 px-6 text-center max-md:aspect-[4/3]">
      <MapPin aria-hidden="true" className="size-9 text-muted" strokeWidth={1.5} />
      <p className="font-semibold text-ink">Map location will be added soon</p>
      <div className="text-sm text-muted">
        <PostalAddress />
      </div>
    </div>
  )
}

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us"
        description={`Contact ${site.name} on WhatsApp, by email (${site.contact.email}) or call ${site.contact.phoneDisplay}. Open 24 hours for enquiries about automotive fasteners and hardware.`}
        path="/contact"
      />
      <JsonLd data={organizationJsonLd()} />

      <PageHero
        eyebrow="Get in touch"
        title={
          <>
            Contact <span className="text-brand">Us</span>
          </>
        }
        lead="Send your requirement on WhatsApp or by email — the quickest ways to reach us. You can also call the office."
        image="/images/home/hero-fasteners.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section aria-label="Contact details and enquiry form" className="bg-surface py-12 md:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <h2 className="text-2xl font-bold">Reach us directly</h2>
            <p className="mt-2 text-muted">WhatsApp and email are the best ways to send product enquiries.</p>
            <div className="mt-6">
              <ContactDetails />
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white p-5 shadow-card sm:p-8">
            <h2 className="text-2xl font-bold">Send an enquiry</h2>
            <p className="mb-6 mt-2 text-muted">
              Fill in the form and send it to us on WhatsApp or by email. Fields marked{' '}
              <span className="text-brand-strong" aria-hidden="true">
                *
              </span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="bg-white py-12 md:py-16">
        <div className="container-site">
          <h2 id="map-title" className="mb-6 text-2xl font-bold">
            Find us
          </h2>
          <MapPanel />
        </div>
      </section>
    </>
  )
}
