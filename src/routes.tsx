import type { RouteObject } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { RouteError } from '@/components/layout/RouteError'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

/**
 * Route table.
 *
 *   /                                      Home            (in the main bundle)
 *   /products, /products/:categorySlug     Catalogue       (lazy chunk)
 *   /products/:categorySlug/:productSlug   Product detail  (lazy chunk)
 *   /about, /contact, /enquiry             Company pages   (lazy chunks)
 *   *                                      404             (in the main bundle)
 *
 * Lazy routes are resolved by the router *before* rendering (both in the browser
 * and in the build-time prerender), so pages never flash a loading state.
 * Every URL is listed in src/prerenderPaths.ts for static HTML generation.
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', lazy: () => import('@/pages/CataloguePage').then((m) => ({ Component: m.CataloguePage })) },
      { path: 'products/:categorySlug', lazy: () => import('@/pages/CataloguePage').then((m) => ({ Component: m.CataloguePage })) },
      {
        path: 'products/:categorySlug/:productSlug',
        lazy: () => import('@/pages/ProductDetailPage').then((m) => ({ Component: m.ProductDetailPage })),
      },
      { path: 'about', lazy: () => import('@/pages/AboutPage').then((m) => ({ Component: m.AboutPage })) },
      { path: 'contact', lazy: () => import('@/pages/ContactPage').then((m) => ({ Component: m.ContactPage })) },
      { path: 'enquiry', lazy: () => import('@/pages/EnquiryPage').then((m) => ({ Component: m.EnquiryPage })) },
      // Development-only style guide (never part of production builds).
      ...(import.meta.env.DEV
        ? [{ path: 'styleguide', lazy: () => import('@/pages/StyleGuidePage').then((m) => ({ Component: m.StyleGuidePage })) }]
        : []),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
