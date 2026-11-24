import { Link } from 'react-router'
import { Seo } from '@/components/layout/Seo'
import { CategoryCard } from '@/components/products/CategoryCard'
import { CtaBand } from '@/components/sections/CtaBand'
import { HomeHero } from '@/components/sections/HomeHero'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ImageFrame } from '@/components/ui/ImageFrame'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/config/site'
import { categories, featuredCategories } from '@/data/categories'

/** Homepage — layout follows design references/svg/ars-bolts-nuts-home.svg. */
export function HomePage() {
  const otherCategories = categories.filter((c) => !featuredCategories.includes(c))

  return (
    <>
      <Seo path="/" image="/images/home/hero-fasteners.webp" />

      <HomeHero />

      {/* Explore Our Products */}
      <Section id="products" tone="surface" aria-labelledby="products-title">
        <SectionHeading
          id="products-title"
          eyebrow="Our Product Range"
          title="Explore Our Products"
          lead="Find the right components for your automotive requirements."
          align="center"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((c) => (
            <li key={c.id}>
              <CategoryCard category={c} />
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-5 text-center">
          <p className="text-[15px] text-muted">
            Also in our range:{' '}
            {otherCategories.map((c, i) => (
              <span key={c.id}>
                <Link
                  to={`/products/${c.slug}`}
                  className="font-semibold text-brand-strong underline-offset-4 hover:text-brand-strong-hover hover:underline"
                >
                  {c.label}
                </Link>
                {i < otherCategories.length - 2 ? ', ' : i === otherCategories.length - 2 ? ' and ' : ''}
              </span>
            ))}
          </p>
          <Button to="/products" variant="outline" arrow>
            View All Products
          </Button>
        </div>
      </Section>

      {/* Company introduction */}
      <Section aria-labelledby="about-title" spacing="lg">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* TEMPORARY IMAGE from the design file (600×260, illustrative). Replace with an ARS photo. */}
          <ImageFrame
            src="/images/home/about-fasteners.webp"
            alt="Assorted bolts, nuts and washers on a workshop surface"
            width={600}
            height={260}
            ratio="21/9"
            // No shadow: the photo's right edge fades to white by design, a shadow would outline it.
            className="rounded-lg"
          />
          <div>
            <Eyebrow>About {site.name}</Eyebrow>
            <h2 id="about-title" className="mt-4 text-[clamp(1.75rem,3.6vw,2.25rem)] font-bold tracking-tight">
              Hardware Components for Automotive Requirements
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-body">
              {site.name} offers a range of automotive hardware components, including bolts, nuts, washers, screws,
              clips and specialised products.
            </p>
            <div className="mt-8">
              <Button to="/about" arrow>
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Looking for the Right Automotive Components?"
        lead="Explore our product range and contact us for your requirements."
      />
    </>
  )
}
