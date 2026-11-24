import { lazy, Suspense } from 'react'
import type { RouteObject } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { RouteError } from '@/components/layout/RouteError'
import { AboutPage } from '@/pages/AboutPage'
import { CataloguePage } from '@/pages/CataloguePage'
import { ContactPage } from '@/pages/ContactPage'
import { EnquiryPage } from '@/pages/EnquiryPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProductDetailPage } from '@/pages/ProductDetailPage'

// Development-only style guide: excluded from production bundles.
const StyleGuidePage = import.meta.env.DEV
  ? lazy(() => import('@/pages/StyleGuidePage').then((m) => ({ default: m.StyleGuidePage })))
  : null

/**
 * Route table. Kept as plain data so build-time prerendering (Phase 6)
 * can enumerate every URL, including one per category and product.
 *
 * Planned:
 *   /                       Home                      (Phase 2 ✓)
 *   /products               Catalogue                 (Phase 3 ✓)
 *   /products/:categorySlug Category listing          (Phase 3 ✓)
 *   /products/:categorySlug/:productSlug  Detail      (Phase 4 ✓)
 *   /about, /contact, /enquiry                        (Phase 5 ✓)
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <CataloguePage /> },
      { path: 'products/:categorySlug', element: <CataloguePage /> },
      { path: 'products/:categorySlug/:productSlug', element: <ProductDetailPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'enquiry', element: <EnquiryPage /> },
      ...(StyleGuidePage
        ? [
            {
              path: 'styleguide',
              element: (
                <Suspense fallback={null}>
                  <StyleGuidePage />
                </Suspense>
              ),
            },
          ]
        : []),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
