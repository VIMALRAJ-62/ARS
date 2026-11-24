import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs'
import { Eyebrow } from '@/components/ui/Eyebrow'

interface PageHeroProps {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  breadcrumbs?: Crumb[]
  /** Decorative background photo (heavily darkened). */
  image?: string
  children?: ReactNode
}

/** Navy page header used by inner pages (design: ars-products-page.svg › PageHero). */
export function PageHero({ eyebrow, title, lead, breadcrumbs, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      {image && (
        <div className="absolute inset-0 -z-10">
          <img src={image} alt="" decoding="async" className="size-full object-cover object-right opacity-70" />
          {/* design: rgba(16,28,44,.96) → .86 → .7 */}
          <div className="absolute inset-0 bg-linear-to-r from-navy/96 via-navy/88 via-55% to-navy/72" />
        </div>
      )}
      <div className="container-site py-16 md:py-20">
        <div className="max-w-3xl">
          {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-[clamp(2.25rem,5.6vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
            {title}
          </h1>
          {lead && <p className="mt-4 max-w-2xl text-base text-on-navy-soft md:text-lg">{lead}</p>}
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mt-6" />}
          {children}
        </div>
      </div>
    </section>
  )
}
