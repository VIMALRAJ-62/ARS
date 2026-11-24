import { Outlet, ScrollRestoration } from 'react-router'

/**
 * Shell shared by every page.
 * Phase 2 adds <SiteHeader /> above <main> and <SiteFooter /> below it.
 */
export function RootLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-100 rounded-md bg-cta px-4 py-3 font-semibold text-cta-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
