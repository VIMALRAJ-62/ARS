import { lazy, Suspense } from 'react'
import { Navigate, type RouteObject } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { RouteError } from '@/components/layout/RouteError'
import { NotFoundPage } from '@/pages/NotFoundPage'

// Development-only style guide: excluded from production bundles.
const StyleGuidePage = import.meta.env.DEV
  ? lazy(() => import('@/pages/StyleGuidePage').then((m) => ({ default: m.StyleGuidePage })))
  : null

/**
 * Route table. Kept as plain data so build-time prerendering (Phase 6)
 * can enumerate every URL, including one per category and product.
 *
 * Planned:
 *   /                       Home                      (Phase 2)
 *   /products               Catalogue                 (Phase 3)
 *   /products/:categorySlug Category listing          (Phase 3)
 *   /products/:categorySlug/:productSlug  Detail      (Phase 4)
 *   /about, /contact, /enquiry                        (Phase 5)
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      // TEMPORARY until the homepage lands in Phase 2.
      { index: true, element: StyleGuidePage ? <Navigate to="/styleguide" replace /> : <NotFoundPage /> },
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
