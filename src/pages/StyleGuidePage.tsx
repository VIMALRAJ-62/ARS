/**
 * STYLE GUIDE — development reference for Phase 1 tokens and UI primitives.
 * Registered only in development builds (see src/routes.tsx); never shipped.
 */
import type { ReactNode } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { Seo } from '@/components/layout/Seo'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ImageFrame } from '@/components/ui/ImageFrame'
import { Logo } from '@/components/ui/Logo'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { site } from '@/config/site'
import { categories } from '@/data/categories'
import { telHref, whatsappHref } from '@/utils/contact'

const swatches: { name: string; token: string; hex: string; on?: string }[] = [
  { name: 'Navy', token: 'navy', hex: '#101C2C', on: '#FFFFFF' },
  { name: 'Steel', token: 'steel', hex: '#263445', on: '#FFFFFF' },
  { name: 'Brand orange', token: 'brand', hex: '#F07824', on: '#101C2C' },
  { name: 'Brand strong', token: 'brand-strong', hex: '#C2540E', on: '#FFFFFF' },
  { name: 'Surface', token: 'surface', hex: '#F1F3F5', on: '#101C2C' },
  { name: 'Line', token: 'line', hex: '#E2E8F0', on: '#101C2C' },
  { name: 'Body text', token: 'body', hex: '#334155', on: '#FFFFFF' },
  { name: 'Muted text', token: 'muted', hex: '#5F6F84', on: '#FFFFFF' },
]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-8">
      <h2 className="mb-6 text-xl font-bold">{title}</h2>
      {children}
    </div>
  )
}

export function StyleGuidePage() {
  return (
    <>
      <Seo title="Style Guide (dev)" noindex />

      <Section tone="navy" spacing="sm">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Logo />
          <Tag tone="brand">Phase 1 · Development only</Tag>
        </div>
        <div className="mt-12 max-w-3xl">
          <Eyebrow tone="dark">Automotive fasteners &amp; hardware</Eyebrow>
          <h1 className="mt-5 text-[clamp(2.25rem,6vw,3.75rem)] font-bold text-white">
            Design system <span className="text-brand">& components</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-on-navy-soft">
            Tokens and UI primitives from the approved products-page design. Every page in later phases is built from
            these pieces.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/styleguide" arrow>
              Primary
            </Button>
            <Button to="/styleguide" variant="outline-light">
              Outline light
            </Button>
          </div>
        </div>
      </Section>

      <Section spacing="md">
        <div className="space-y-14">
          <Block title="Colour tokens">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {swatches.map((s) => (
                <li key={s.token} className="overflow-hidden rounded-lg border border-line">
                  <div className="flex h-20 items-end p-3 text-sm font-semibold" style={{ background: s.hex, color: s.on }}>
                    Aa {s.on && `${contrast(s.hex, s.on).toFixed(2)}:1`}
                  </div>
                  <div className="p-3 text-sm">
                    <div className="font-semibold text-ink">{s.name}</div>
                    <code className="text-muted">
                      {s.token} · {s.hex}
                    </code>
                  </div>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Decision needed: primary button colour">
            <p className="mb-6 max-w-3xl">
              The design uses <strong>white text on #F07824</strong>, which measures{' '}
              <strong>{contrast('#FFFFFF', '#F07824').toFixed(2)}:1</strong> and fails WCAG AA (4.5:1 needed). Two
              accessible options — the active one is set by <code>--color-cta*</code> in{' '}
              <code>src/styles/index.css</code>:
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { label: 'As designed (fails AA)', bg: '#F07824', fg: '#FFFFFF' },
                { label: 'A · Navy on brand orange', bg: '#F07824', fg: '#101C2C' },
                { label: 'B · White on burnt orange (chosen)', bg: '#C2540E', fg: '#FFFFFF' },
              ].map((o) => (
                <div key={o.label} className="rounded-lg bg-navy p-6">
                  <p className="mb-4 text-sm font-semibold text-white">{o.label}</p>
                  <span
                    className="inline-flex min-h-12 items-center rounded-md px-6 text-[15px] font-semibold"
                    style={{ background: o.bg, color: o.fg }}
                  >
                    Explore Products →
                  </span>
                  <p className="mt-3 text-sm text-on-navy-muted">{contrast(o.bg, o.fg).toFixed(2)}:1</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Typography">
            <div className="space-y-5">
              <p className="font-display text-[clamp(2.25rem,6vw,3.75rem)] font-bold leading-none text-ink">
                Space Grotesk 700 — Display
              </p>
              <h2 className="text-[clamp(1.75rem,3.6vw,2.25rem)] font-bold">Section heading — Explore Our Products</h2>
              <h3 className="text-lg font-semibold">Card title — 13mm Collar Bolt</h3>
              <p className="max-w-2xl">
                Inter — body text. Explore our range of automotive fasteners and hardware components, designed to meet
                diverse vehicle requirements.
              </p>
              <p className="text-sm text-muted">Muted / secondary text — Showing 39 of 39 products</p>
            </div>
          </Block>

          <Block title="Buttons">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <Button to="/styleguide" arrow>
                  Enquire Now
                </Button>
                <Button to="/styleguide" variant="secondary">
                  Secondary
                </Button>
                <Button to="/styleguide" variant="outline">
                  Outline
                </Button>
                <Button href={whatsappHref({ productName: '13mm Collar Bolt', productId: 'bolts-13mm-collar' })} variant="whatsapp" external iconStart={<MessageCircle />}>
                  WhatsApp enquiry
                </Button>
                <Button to="/styleguide" variant="ghost" arrow>
                  Learn more
                </Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm" arrow>
                  Small
                </Button>
                <Button size="md" arrow>
                  Medium
                </Button>
                <Button size="lg" arrow>
                  Large
                </Button>
              </div>
            </div>
          </Block>

          <Block title="Eyebrows, headings & tags">
            <div className="space-y-10">
              <SectionHeading
                eyebrow="Our product range"
                title="Explore Our Products"
                lead="Find the right components for your automotive requirements."
                align="center"
              />
              <div className="flex flex-wrap gap-3">
                {categories.map((c) => (
                  <Tag key={c.id}>{c.shortLabel ?? c.label}</Tag>
                ))}
                <Tag tone="brand">Brand</Tag>
                <Tag tone="neutral">Neutral</Tag>
              </div>
            </div>
          </Block>

          <Block title="Image frames">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <figure>
                <ImageFrame alt="Placeholder — no image yet" className="rounded-lg" />
                <figcaption className="mt-2 text-sm text-muted">No src → placeholder</figcaption>
              </figure>
              <figure>
                <ImageFrame src="/images/does-not-exist.webp" alt="Broken image path" className="rounded-lg" />
                <figcaption className="mt-2 text-sm text-muted">Broken src → placeholder</figcaption>
              </figure>
              <figure>
                <ImageFrame
                  src="/images/brand/logo-full-600.webp"
                  alt={`${site.logoName} logo`}
                  fit="contain"
                  ratio="1/1"
                  className="rounded-lg border border-line bg-white"
                />
                <figcaption className="mt-2 text-sm text-muted">Full logo (light backgrounds)</figcaption>
              </figure>
              <figure>
                <ImageFrame alt="Placeholder on navy" placeholderTone="dark" ratio="1/1" className="rounded-lg" />
                <figcaption className="mt-2 text-sm text-muted">Dark placeholder</figcaption>
              </figure>
            </div>
          </Block>

          <Block title="Logo lockups">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-navy p-8">
                <Logo linked={false} size="lg" />
              </div>
              <div className="rounded-lg border border-line p-8">
                <Logo linked={false} size="lg" tone="onLight" />
              </div>
            </div>
          </Block>

          <Block title="Contact config">
            <dl className="grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="font-semibold text-ink">Phone</dt>
              <dd>
                <a className="inline-flex items-center gap-2 text-brand-strong underline" href={telHref()}>
                  <Phone aria-hidden="true" className="size-4" />
                  {site.contact.phoneDisplay}
                </a>
              </dd>
              <dt className="font-semibold text-ink">Email</dt>
              <dd>{site.contact.email ?? <em className="text-muted">not yet provided (hidden on site)</em>}</dd>
              <dt className="font-semibold text-ink">Address</dt>
              <dd>{site.contact.address ? site.contact.address.city : <em className="text-muted">not yet provided (hidden on site)</em>}</dd>
              <dt className="font-semibold text-ink">Hours</dt>
              <dd>{site.contact.hours ? 'set' : <em className="text-muted">not yet provided (hidden on site)</em>}</dd>
            </dl>
          </Block>
        </div>
      </Section>
    </>
  )
}
