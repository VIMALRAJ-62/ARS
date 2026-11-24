import { site } from '@/config/site'
import { getCategory } from '@/data/categories'
import type { Category, Product } from '@/types/catalogue'

export const productsPath = '/products'

export function categoryPath(category: Pick<Category, 'slug'>): string {
  return `${productsPath}/${category.slug}`
}

export function productPath(product: Pick<Product, 'slug' | 'category'>): string {
  return `${categoryPath(getCategory(product.category))}/${product.slug}`
}

/** Absolute URL for sharing (WhatsApp messages, Open Graph). Uses site.url once configured. */
export function absoluteUrl(path: string): string {
  const origin = site.url ?? (typeof window !== 'undefined' ? window.location.origin : '')
  return origin ? new URL(path, origin).toString() : path
}
