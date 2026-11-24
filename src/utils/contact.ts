import { site } from '@/config/site'

/** `tel:` link for the business phone. */
export function telHref(e164: string = site.contact.phoneE164): string {
  return `tel:${e164}`
}

/** `mailto:` link, or undefined while no email address is configured. */
export function mailHref(subject?: string): string | undefined {
  if (!site.contact.email) return undefined
  return subject ? `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}` : `mailto:${site.contact.email}`
}

export interface WhatsAppEnquiry {
  productName?: string
  productId?: string
  categoryLabel?: string
  /** Page the visitor was on, so ARS can see exactly which product they mean. */
  pageUrl?: string
  /** Free-text requirement, e.g. what the visitor searched for but could not find. */
  requirement?: string
  /** A specific catalogue line, e.g. "13 × 30 — Caliper bolt (Pulsar)". */
  item?: string
}

/** Professional, prefilled WhatsApp enquiry text. */
export function whatsappMessage({ productName, productId, categoryLabel, pageUrl, requirement, item }: WhatsAppEnquiry = {}): string {
  const lines = [`Hello ${site.name},`, '']
  if (requirement && !productName) {
    lines.push('I am looking for the following component:')
    lines.push(requirement)
    lines.push('', 'Vehicle model / size / quantity: ')
  } else if (productName) {
    lines.push('I would like to enquire about the following product:')
    lines.push(`Product: ${productName}`)
    if (item) lines.push(`Item: ${item}`)
    if (productId) lines.push(`Product ID: ${productId}`)
    if (categoryLabel) lines.push(`Category: ${categoryLabel}`)
    if (pageUrl) lines.push(`Link: ${pageUrl}`)
    lines.push('', item ? 'Required quantity: ' : 'Required size / quantity: ')
  } else {
    lines.push('I would like to enquire about your automotive fasteners and hardware components.')
  }
  lines.push('', 'Thank you.')
  return lines.join('\n')
}

/** wa.me deep link with the prefilled message. */
export function whatsappHref(enquiry: WhatsAppEnquiry = {}): string {
  const number = site.contact.whatsappE164.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(enquiry))}`
}
