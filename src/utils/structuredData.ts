import { site } from '@/config/site'
import { absoluteUrl } from '@/utils/paths'

/** schema.org Organization built only from verified config (an example address is left out). */
export function organizationJsonLd(): Record<string, unknown> {
  const { contact } = site
  const a = contact.address
  return {
    '@type': 'Organization',
    name: site.name,
    slogan: site.tagline,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/images/brand/logo-full-600.png'),
    telephone: contact.phoneE164,
    ...(contact.email ? { email: contact.email } : {}),
    ...(site.founders.length
      ? {
          founder: site.founders.map((name) => {
            const leader = site.leadership.find((l) => l.name === name)
            return {
              '@type': 'Person',
              name,
              ...(leader ? { jobTitle: leader.role, image: absoluteUrl(leader.photo.src640) } : {}),
            }
          }),
        }
      : {}),
    ...(site.gstin ? { taxID: site.gstin } : {}),
    ...(a && !a.placeholder
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: [a.line1, a.line2].filter(Boolean).join(', '),
            addressLocality: a.city,
            addressRegion: a.state,
            postalCode: a.postalCode,
            addressCountry: 'IN',
          },
        }
      : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: contact.phoneE164,
      ...(contact.email ? { email: contact.email } : {}),
      ...(contact.openingHoursSpec ? { hoursAvailable: contact.openingHoursSpec } : {}),
      availableLanguage: ['en'],
    },
  }
}
