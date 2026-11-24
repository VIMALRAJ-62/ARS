import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { site } from '@/config/site'

/**
 * Homepage hero (design: ars-bolts-nuts-home.svg › Hero).
 *
 * TEMPORARY IMAGE: /images/home/hero-fasteners.webp is cropped from the design
 * file (555×405, illustrative, not ARS stock). Replace with a clean photo
 * ≥ 1600 px wide — same file name, no code change needed.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy">
      {/* Image: full-bleed behind text on small screens, right-hand panel on desktop */}
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[58%] lg:max-w-[860px]">
        <img
          src="/images/home/hero-fasteners.webp"
          alt=""
          width={555}
          height={405}
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover object-[60%_50%]"
        />
        {/* Fade the photo into the navy background (design: heroFade) */}
        <div className="absolute inset-0 bg-navy/85 lg:bg-transparent lg:bg-linear-to-r lg:from-navy lg:via-navy/55 lg:via-30% lg:to-transparent lg:to-70%" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-navy/80 to-transparent" />
      </div>

      <div className="container-site relative flex min-h-[540px] flex-col justify-center py-20 lg:min-h-[600px]">
        <div className="max-w-[640px]">
          <Eyebrow tone="dark" as="p">
            Automotive Fasteners &amp; Hardware
          </Eyebrow>
          {/* Sized so "The Right Fasteners." stays on one line on desktop, as in the design */}
          <h1 id="hero-title" className="mt-6 text-[clamp(2.5rem,5.4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white">
            The Right Fasteners.
            <span className="block text-brand">Every Time.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-on-navy-soft md:text-xl">
            Explore a wide range of automotive bolts, nuts, washers, screws and specialised hardware components.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button to="/products" size="lg" arrow>
              Explore Products
            </Button>
            <Button to="/contact" size="lg" variant="outline-light">
              Contact Us
            </Button>
          </div>
          <p className="mt-10 text-sm font-bold tracking-[0.06em]">
            <span className="text-brand">{site.name}</span>
            <span aria-hidden="true" className="mx-2.5 text-brand">
              ·
            </span>
            <span className="font-medium text-on-navy-faint">{site.tagline}</span>
          </p>
        </div>
      </div>

      <a
        href="#products"
        onClick={(e) => {
          const target = document.getElementById('products')
          if (!target) return
          e.preventDefault()
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
          target.setAttribute('tabindex', '-1')
          target.focus({ preventScroll: true })
        }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-on-navy-soft transition-colors hover:text-white md:flex"
        // on-navy-soft (not -faint): over the photo the faint tone measured 4.39:1 at 1440px
      >
        <span>Scroll to products</span>
        <ChevronDown aria-hidden="true" className="size-5" />
      </a>
    </section>
  )
}
