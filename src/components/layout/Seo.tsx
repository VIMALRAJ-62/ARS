import { site } from '@/config/site'

interface SeoProps {
  /** Page title without the brand suffix, e.g. 'Our Products'. Omit on the homepage. */
  title?: string
  description?: string
  /** Route path, e.g. '/products/bolts' — used for canonical/OG URLs once site.url is set. */
  path?: string
  /** Absolute or root-relative image for social sharing. */
  image?: string
  noindex?: boolean
}

/**
 * Per-page <head> tags. React 19 hoists <title>/<meta>/<link> rendered
 * anywhere in the tree into the document head — no extra library needed.
 */
export function Seo({ title, description = site.description, path, image, noindex }: SeoProps) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Automotive Fasteners & Hardware`
  const canonical = site.url && path !== undefined ? new URL(path, site.url).toString() : undefined
  const ogImage = image && site.url ? new URL(image, site.url).toString() : image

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
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
    </>
  )
}
