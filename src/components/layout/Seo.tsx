import { site } from '@/config/site'

/** Branded 1200×630 social preview (WhatsApp, Facebook, LinkedIn, X). */
const DEFAULT_OG = { src: '/images/og/ars-traders-og.jpg', width: 1200, height: 630, alt: `${site.name} — The Right Fasteners. Every Time.` }

interface SeoProps {
  /** Page title without the brand suffix, e.g. 'Our Products'. Omit on the homepage. */
  title?: string
  description?: string
  /** Route path, e.g. '/products/bolts' — used for canonical/OG URLs once site.url is set. */
  path?: string
  /** Root-relative image for social sharing (e.g. a product photo). Defaults to the branded preview. */
  image?: string
  imageAlt?: string
  noindex?: boolean
}

/**
 * Per-page <head> tags. React 19 hoists <title>/<meta>/<link> rendered anywhere in
 * the tree into the document head; the build-time prerender writes them into each
 * page's static HTML. Absolute URLs (canonical, og:url, og:image) need site.url,
 * which is set from VITE_SITE_URL once the domain exists.
 */
export function Seo({ title, description = site.description, path, image, imageAlt, noindex }: SeoProps) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Automotive Fasteners & Hardware`
  const canonical = site.url && path !== undefined ? new URL(path, site.url).toString() : undefined
  const img = image ? { src: image, alt: imageAlt ?? fullTitle } : DEFAULT_OG
  const ogImage = site.url ? new URL(img.src, site.url).toString() : img.src

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={site.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={img.alt} />
      {'width' in img && <meta property="og:image:width" content={String(img.width)} />}
      {'height' in img && <meta property="og:image:height" content={String(img.height)} />}
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
