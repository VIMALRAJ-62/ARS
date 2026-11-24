import { isRouteErrorResponse, useRouteError } from 'react-router'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { Button } from '@/components/ui/Button'
import { site } from '@/config/site'

/** Router error boundary: 404s get the branded 404 page, anything else a calm fallback. */
export function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />

  if (import.meta.env.DEV) console.error(error)
  return (
    <section role="alert" className="container-site py-24 text-center">
      <title>{`Something went wrong | ${site.name}`}</title>
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        Sorry — this page failed to load. Please try again, or return to the homepage.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Button onClick={() => window.location.reload()}>Try again</Button>
        <Button href="/" variant="outline">
          Go to Home
        </Button>
      </div>
    </section>
  )
}
