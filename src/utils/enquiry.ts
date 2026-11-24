import { site } from '@/config/site'
import { getCategory } from '@/data/categories'
import { getProduct } from '@/data/products'
import type { CategoryId } from '@/types/catalogue'

/**
 * Enquiry form model.
 *
 * Delivery: there is no server. On submit the enquiry is composed into a
 * WhatsApp message or an email (mailto:) that the visitor sends from their own
 * app — the owner's chosen channels. The UI never claims an enquiry was
 * received; it tells the visitor to press Send in WhatsApp / their email app.
 * To add server delivery later (e.g. Web3Forms/Formspree), post `buildEnquiryText`
 * from EnquiryForm's submit handler.
 */
export interface EnquiryFields {
  name: string
  company: string
  email: string
  phone: string
  category: CategoryId | ''
  productId: string
  quantity: string
  message: string
}

export const emptyEnquiry: EnquiryFields = {
  name: '',
  company: '',
  email: '',
  phone: '',
  category: '',
  productId: '',
  quantity: '',
  message: '',
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Digits only, allowing a leading +. 10–13 digits covers Indian mobiles/landlines with or without +91. */
export function cleanPhone(value: string): string {
  return value.replace(/[\s()-]/g, '')
}

export function validateEnquiry(f: EnquiryFields): EnquiryErrors {
  const e: EnquiryErrors = {}
  if (f.name.trim().length < 2) e.name = 'Enter your full name.'
  const phone = cleanPhone(f.phone)
  if (!phone) e.phone = 'Enter a phone number so we can reach you.'
  else if (!/^\+?\d{10,13}$/.test(phone)) e.phone = 'Enter a valid phone number, e.g. 98765 43210.'
  if (f.email.trim() && !EMAIL.test(f.email.trim())) e.email = 'Enter a valid email address, e.g. name@example.com.'
  if (f.message.trim().length < 5 && !f.productId) e.message = 'Tell us what you need — the part, size or vehicle model.'
  if (f.quantity.length > 60) e.quantity = 'Keep the quantity short, e.g. "500 pcs".'
  return e
}

export function buildEnquiryText(f: EnquiryFields): string {
  const product = f.productId ? getProduct(f.productId) : undefined
  const category = f.category ? getCategory(f.category).label : product ? getCategory(product.category).label : ''
  const rows: [string, string][] = [
    ['Name', f.name.trim()],
    ['Company', f.company.trim()],
    ['Phone', f.phone.trim()],
    ['Email', f.email.trim()],
    ['Category', category],
    ['Product', product ? `${product.name} (ID: ${product.id})` : f.productId === 'other' ? 'Not listed / not sure' : ''],
    ['Quantity', f.quantity.trim()],
  ]
  const lines = [`Hello ${site.name},`, '', 'New product enquiry:', '']
  for (const [k, v] of rows) if (v) lines.push(`${k}: ${v}`)
  if (f.message.trim()) lines.push('', 'Requirements:', f.message.trim())
  lines.push('', 'Thank you.')
  return lines.join('\n')
}

export function enquiryWhatsAppUrl(f: EnquiryFields): string {
  const number = site.contact.whatsappE164.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(buildEnquiryText(f))}`
}

export function enquiryMailtoUrl(f: EnquiryFields): string | undefined {
  if (!site.contact.email) return undefined
  const product = f.productId ? getProduct(f.productId) : undefined
  const subject = `Enquiry${product ? `: ${product.name}` : ''} — ${f.name.trim()}`
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildEnquiryText(f))}`
}
