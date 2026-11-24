import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { categoryPath, productPath, productsPath } from '@/utils/paths'

/** Every public URL, generated as static HTML at build time (and listed in sitemap.xml). */
export function prerenderPaths(): string[] {
  return [
    '/',
    productsPath,
    ...categories.map(categoryPath),
    ...products.map(productPath),
    '/about',
    '/contact',
    '/enquiry',
  ]
}

/** Rendered to 404.html for static hosts. */
export const notFoundPath = '/__not-found__'
