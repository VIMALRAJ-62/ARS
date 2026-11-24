import { Outlet, ScrollRestoration } from 'react-router'
import { FloatingActions } from './FloatingActions'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/** Shell shared by every page: skip link, header, page content, footer, floating shortcuts. */
export function RootLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-100 rounded-md bg-cta px-4 py-3 font-semibold text-cta-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <FloatingActions />
      <ScrollRestoration />
    </>
  )
}
