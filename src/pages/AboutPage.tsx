import { Link } from 'react-router'
import { ArrowRight, Clock, Eye, Handshake, LayoutGrid, Store, Target, Truck, Users } from 'lucide-react'
import { JsonLd } from '@/components/layout/JsonLd'
import { Seo } from '@/components/layout/Seo'
import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ImageFrame } from '@/components/ui/ImageFrame'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/config/site'
import { categories } from '@/data/categories'
import { products, productsInCategory } from '@/data/products'
import { vehicles } from '@/data/vehicles'
import { mailHref, whatsappHref } from '@/utils/contact'
import { categoryPath } from '@/utils/paths'
import { organizationJsonLd } from '@/utils/structuredData'

/*
 * Copy rules: facts here come from the owner (founders, customers, hours, channels)
 * or the catalogue (range, counts). Vision & mission: drafted at the owner's request and
 * approved by the owner on 2026-11-25. No years, certifications or volume claims.
 */
const VISION =
  'To be the first call for shops and dealers who need automotive fasteners — the place where the right part is always within reach.'
const MISSION = [
  'Keep a wide, well-organised range of bolts, nuts, washers, screws, clips and components for popular two-wheelers.',
  'Make the right part easy to find — by size, by vehicle or by name — and easy to order on WhatsApp or by email.',
  'Deal fairly and honestly with every customer, in the spirit of Live & Let Live.',
]

const customerIcons = [Store, Truck, Users]
const customerText: Record<string, string> = {
  Shops: 'Spare-parts and hardware shops keeping everyday fasteners in stock.',
  Dealers: 'Dealers sourcing fasteners and components across our range.',
  'Other buyers': 'Anyone who needs the right automotive fastener or component.',
}

export function AboutPage() {
  const email = mailHref()
  const [first, second] = site.founders

  return (
    <>
      <Seo
        title="About Us"
        description={`${site.name} supplies automotive fasteners and hardware components to shops, dealers and other buyers. Founded by ${site.founders.join(' and ')}.`}
        path="/about"
      />
      <JsonLd data={organizationJsonLd()} />

      <PageHero
        eyebrow="About us"
        title={
          <>
            About <span className="text-brand">{site.name}</span>
          </>
        }
        lead="Automotive fasteners and hardware components for shops, dealers and other buyers."
        image="/images/home/hero-fasteners.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Company overview */}
      <Section aria-labelledby="overview-title" spacing="lg">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="overview-title" className="mt-4 text-[clamp(1.75rem,3.6vw,2.25rem)] font-bold tracking-tight">
              The right fasteners. Every time.
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-body">
              <p>
                {site.name} supplies automotive fasteners and hardware components — washers, clips and pins, screws, nuts,
                bolts, sets and special kits, and other components — to shops, dealers and other buyers.
              </p>
              {first && second && (
                <p>
                  The business was founded by <strong className="font-semibold text-ink">{first}</strong> and{' '}
                  <strong className="font-semibold text-ink">{second}</strong>. Their names come together in{' '}
                  <strong className="font-semibold text-ink">SRIRAM</strong>, and the business follows one simple principle:{' '}
                  <span className="font-semibold text-brand-strong">Live &amp; Let Live.</span>
                </p>
              )}
            </div>
          </div>
          <ImageFrame
            src="/images/home/about-fasteners.webp"
            alt="Assorted bolts, nuts and washers on a workshop surface"
            width={600}
            height={260}
            ratio="21/9"
            className="rounded-lg"
          />
        </div>
      </Section>

      {/* Leadership — owner-supplied photo and titles (2026-11-29) */}
      {site.leadership.length > 0 && (
        <Section tone="surface" aria-labelledby="leadership-title">
          <SectionHeading
            id="leadership-title"
            eyebrow="Leadership"
            title="Our Managing Directors"
            lead={`${site.name} is led by its founders, ${site.leadership.map((p) => p.name).join(' and ')}.`}
            align="center"
          />
          <ul className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
            {site.leadership.map((person) => (
              <li key={person.name}>
                <figure className="overflow-hidden rounded-lg border border-line bg-white shadow-card">
                  <img
                    src={person.photo.src640}
                    srcSet={`${person.photo.src400} 400w, ${person.photo.src640} 640w`}
                    sizes="(min-width: 640px) 360px, 92vw"
                    alt={`${person.name}, ${person.role} of ${site.name}`}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full bg-white object-cover object-top"
                  />
                  <figcaption className="border-t-4 border-brand px-6 py-5 text-center">
                    <span className="block font-display text-2xl font-bold text-ink">{person.name}</span>
                    <span className="mt-1 block text-sm font-semibold uppercase tracking-[0.08em] text-brand-strong">
                      {person.role}
                    </span>
                    <span className="mt-1 block text-sm text-muted">Co-founder, {site.name}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Business activities / portfolio */}
      <Section aria-labelledby="range-title">
        <SectionHeading
          id="range-title"
          eyebrow="What we supply"
          title="Our product portfolio"
          lead={`${products.length} product lines across ${categories.length} categories, with sizes and fitments for ${Object.keys(vehicles).length} vehicle names listed in our catalogue.`}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                to={categoryPath(c)}
                className="group flex h-full flex-col rounded-lg border border-line bg-white p-5 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-lg font-bold text-ink">{c.label}</span>
                  <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-muted">{productsInCategory(c.id).length}</span>
                </span>
                {c.summary && <span className="mt-2 text-sm text-muted">{c.summary}</span>}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-strong">
                  View range
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/products"
              className="flex h-full flex-col justify-center rounded-lg bg-navy p-5 text-white transition-colors hover:bg-steel"
            >
              <LayoutGrid aria-hidden="true" className="size-6 text-brand" />
              <span className="mt-3 font-display text-lg font-bold">Browse the full catalogue</span>
              <span className="mt-1 text-sm text-on-navy-soft">Search by size, vehicle or name</span>
            </Link>
          </li>
        </ul>
      </Section>

      {/* Customers */}
      <Section tone="surface" aria-labelledby="customers-title">
        <SectionHeading id="customers-title" eyebrow="Who we serve" title="Supplying shops, dealers and more" align="center" />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {site.customers.map((name, i) => {
            const Icon = customerIcons[i] ?? Users
            return (
              <li key={name} className="rounded-lg border border-line bg-white p-6 text-center">
                <span aria-hidden="true" className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-brand-tint text-brand-strong">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-4 text-xl font-bold">{name}</h3>
                {customerText[name] && <p className="mt-2 text-muted">{customerText[name]}</p>}
              </li>
            )
          })}
        </ul>
      </Section>

      {/* Vision & mission */}
      <Section tone="navy" aria-labelledby="vision-title">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-lg border border-white/10 bg-navy-800 p-7 md:p-9">
            <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-md bg-brand/15 text-brand">
              <Eye className="size-6" />
            </span>
            <h2 id="vision-title" className="mt-5 text-2xl font-bold">
              Our Vision
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-on-navy-soft">{VISION}</p>
          </article>
          <article className="rounded-lg border border-white/10 bg-navy-800 p-7 md:p-9">
            <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-md bg-brand/15 text-brand">
              <Target className="size-6" />
            </span>
            <h2 className="mt-5 text-2xl font-bold">Our Mission</h2>
            <ul className="mt-3 space-y-3 text-[17px] leading-relaxed text-on-navy-soft">
              {MISSION.map((m) => (
                <li key={m} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-0.5 w-4 shrink-0 bg-brand" />
                  {m}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      {/* How we work — only verifiable statements */}
      <Section aria-labelledby="approach-title">
        <SectionHeading id="approach-title" eyebrow="How we work" title="Simple to find, simple to order" />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          <li className="rounded-lg bg-surface p-6">
            <LayoutGrid aria-hidden="true" className="size-7 text-brand-strong" />
            <h3 className="mt-4 text-lg font-bold">Organised by size and vehicle</h3>
            <p className="mt-2 text-muted">Our catalogue lists sizes and vehicle fitments, so you can find the exact part you need.</p>
          </li>
          <li className="rounded-lg bg-surface p-6">
            <Clock aria-hidden="true" className="size-7 text-brand-strong" />
            <h3 className="mt-4 text-lg font-bold">Reachable 24 hours</h3>
            <p className="mt-2 text-muted">Send your enquiry on WhatsApp or by email at any time of day.</p>
          </li>
          <li className="rounded-lg bg-surface p-6">
            <Handshake aria-hidden="true" className="size-7 text-brand-strong" />
            <h3 className="mt-4 text-lg font-bold">Live &amp; Let Live</h3>
            <p className="mt-2 text-muted">Fair, straightforward dealing with every shop, dealer and buyer.</p>
          </li>
        </ul>
      </Section>

      <CtaBand
        title="Let’s Talk About Your Requirements"
        lead="Contact us on WhatsApp or by email with the parts, sizes and quantities you need."
        actions={
          <>
            <Button href={whatsappHref()} external variant="whatsapp" iconStart={<WhatsAppIcon />}>
              WhatsApp Us
            </Button>
            {email && (
              <Button href={email} variant="outline-light">
                Email {site.contact.email}
              </Button>
            )}
          </>
        }
      />
    </>
  )
}
