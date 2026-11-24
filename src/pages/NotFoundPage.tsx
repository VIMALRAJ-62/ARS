import { Seo } from '@/components/layout/Seo'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" noindex />
      <section className="bg-navy py-24 md:py-32">
        <div className="container-site max-w-2xl text-center">
          <Eyebrow tone="dark" align="center" className="mb-5">
            Error 404
          </Eyebrow>
          <h1 className="text-[clamp(2.25rem,6vw,3.5rem)] font-bold text-white">
            This page <span className="text-brand">doesn’t exist.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-on-navy-soft">
            The link may be out of date, or the page may have moved. Try our product catalogue or get in touch.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button to="/products" arrow>
              Explore Products
            </Button>
            <Button to="/" variant="outline-light">
              Back to Home
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
