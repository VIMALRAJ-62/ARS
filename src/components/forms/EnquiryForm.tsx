import { useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { ChevronDown, CircleCheck, Mail, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { site } from '@/config/site'
import { categories } from '@/data/categories'
import { getProduct, products } from '@/data/products'
import type { CategoryId } from '@/types/catalogue'
import {
  emptyEnquiry,
  enquiryMailtoUrl,
  enquiryWhatsAppUrl,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryFields,
} from '@/utils/enquiry'
import { FormField } from './FormField'

type Channel = 'whatsapp' | 'email'

const fieldOrder: (keyof EnquiryFields)[] = ['name', 'company', 'phone', 'email', 'category', 'productId', 'quantity', 'message']
const fieldLabels: Record<keyof EnquiryFields, string> = {
  name: 'Full name',
  company: 'Company / shop name',
  phone: 'Phone number',
  email: 'Email',
  category: 'Product category',
  productId: 'Product',
  quantity: 'Required quantity',
  message: 'Message / requirements',
}

function initialFields(productId?: string): EnquiryFields {
  const product = productId ? getProduct(productId) : undefined
  return product ? { ...emptyEnquiry, category: product.category, productId: product.id } : emptyEnquiry
}

interface EnquiryFormProps {
  /** Pre-select a product (e.g. from /enquiry?product=13mm-collar-bolt). */
  initialProductId?: string
}

/**
 * Enquiry form. Validates in the browser, then hands the composed enquiry to
 * WhatsApp or the visitor's email app. See utils/enquiry.ts for delivery notes.
 */
export function EnquiryForm({ initialProductId }: EnquiryFormProps) {
  const uid = useId()
  const fid = (k: keyof EnquiryFields) => `${uid}-${k}`
  const [fields, setFields] = useState<EnquiryFields>(() => initialFields(initialProductId))
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [sent, setSent] = useState<{ channel: Channel; href: string } | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const productOptions = useMemo(
    () => (fields.category ? products.filter((p) => p.category === fields.category) : products),
    [fields.category],
  )

  const set = <K extends keyof EnquiryFields>(key: K, value: EnquiryFields[K]) => {
    const next = { ...fields, [key]: value }
    if (key === 'category' && next.productId && next.productId !== 'other' && getProduct(next.productId)?.category !== value) {
      next.productId = ''
    }
    if (key === 'productId' && value && value !== 'other') next.category = getProduct(value as string)?.category ?? next.category
    setFields(next)
    if (attempted) setErrors(validateEnquiry(next))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const channel: Channel = submitter?.value === 'email' ? 'email' : 'whatsapp'
    const found = validateEnquiry(fields)
    setAttempted(true)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    if (channel === 'whatsapp') {
      const href = enquiryWhatsAppUrl(fields)
      window.open(href, '_blank', 'noopener,noreferrer')
      setSent({ channel, href })
    } else {
      const href = enquiryMailtoUrl(fields)
      if (!href) return
      window.location.href = href
      setSent({ channel, href })
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const reset = () => {
    setFields(emptyEnquiry)
    setErrors({})
    setAttempted(false)
    setSent(null)
  }

  const errorList = fieldOrder.filter((k) => errors[k])

  if (sent) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-lg border border-success/30 bg-white p-6 outline-none md:p-8">
        <CircleCheck aria-hidden="true" className="size-10 text-success" />
        <h3 className="mt-4 text-2xl font-bold">
          {sent.channel === 'whatsapp' ? 'Your enquiry is ready in WhatsApp' : 'Your enquiry is ready in your email app'}
        </h3>
        <p className="mt-3 text-body">
          <strong className="font-semibold text-ink">One more step:</strong> press <strong>Send</strong> in{' '}
          {sent.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'} to deliver it to {site.name}. The enquiry is not sent
          until you do.
        </p>
        <p className="mt-3 text-sm text-muted">
          {sent.channel === 'whatsapp' ? 'WhatsApp didn’t open?' : 'Email app didn’t open?'}{' '}
          <a
            href={sent.href}
            target={sent.channel === 'whatsapp' ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="font-semibold text-brand-strong underline"
          >
            Open it again
          </a>
          {sent.channel === 'email' && site.contact.email && (
            <>
              {' '}
              or write to{' '}
              <a href={`mailto:${site.contact.email}`} className="font-semibold text-brand-strong underline">
                {site.contact.email}
              </a>
            </>
          )}
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setSent(null)}>
            Back to my enquiry
          </Button>
          <Button variant="ghost" onClick={reset} iconStart={<RotateCcw />}>
            Start a new enquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Product enquiry" className="space-y-5">
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-lg border-2 border-danger bg-danger/5 p-4 outline-none">
          <p className="font-semibold text-danger">Please check {errorList.length === 1 ? 'this field' : `these ${errorList.length} fields`}:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errorList.map((k) => (
              <li key={k}>
                <a href={`#${fid(k)}`} className="text-danger underline">
                  {fieldLabels[k]}: {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id={fid('name')} label={fieldLabels.name} required error={errors.name}>
          {(p) => <input {...p} className={`${p.className} h-12`} type="text" autoComplete="name" value={fields.name} onChange={(e) => set('name', e.target.value)} />}
        </FormField>
        <FormField id={fid('company')} label={fieldLabels.company} error={errors.company}>
          {(p) => <input {...p} className={`${p.className} h-12`} type="text" autoComplete="organization" value={fields.company} onChange={(e) => set('company', e.target.value)} />}
        </FormField>
        <FormField id={fid('phone')} label={fieldLabels.phone} required error={errors.phone}>
          {(p) => (
            <input
              {...p}
              className={`${p.className} h-12`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 98765 43210"
              value={fields.phone}
              onChange={(e) => set('phone', e.target.value)}
            />
          )}
        </FormField>
        <FormField id={fid('email')} label={fieldLabels.email} error={errors.email}>
          {(p) => <input {...p} className={`${p.className} h-12`} type="email" autoComplete="email" value={fields.email} onChange={(e) => set('email', e.target.value)} />}
        </FormField>

        <FormField id={fid('category')} label={fieldLabels.category} error={errors.category}>
          {(p) => (
            <div className="relative">
              <select {...p} className={`${p.className} h-12 cursor-pointer appearance-none pr-10`} value={fields.category} onChange={(e) => set('category', e.target.value as CategoryId | '')}>
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
            </div>
          )}
        </FormField>
        <FormField id={fid('productId')} label={fieldLabels.productId} error={errors.productId}>
          {(p) => (
            <div className="relative">
              <select {...p} className={`${p.className} h-12 cursor-pointer appearance-none pr-10`} value={fields.productId} onChange={(e) => set('productId', e.target.value)}>
                <option value="">Select a product</option>
                {productOptions.map((prod) => (
                  <option key={prod.id} value={prod.id}>
                    {prod.name}
                  </option>
                ))}
                <option value="other">Not listed / not sure</option>
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
            </div>
          )}
        </FormField>
      </div>

      <FormField id={fid('quantity')} label={fieldLabels.quantity} hint='For example "500 pcs" or "2 boxes".' error={errors.quantity}>
        {(p) => <input {...p} className={`${p.className} h-12 sm:max-w-xs`} type="text" value={fields.quantity} onChange={(e) => set('quantity', e.target.value)} />}
      </FormField>

      <FormField
        id={fid('message')}
        label={fieldLabels.message}
        required={!fields.productId}
        hint="Size, vehicle model and any other details."
        error={errors.message}
      >
        {(p) => <textarea {...p} className={`${p.className} min-h-32 py-3`} rows={5} value={fields.message} onChange={(e) => set('message', e.target.value)} />}
      </FormField>

      <div className="border-t border-line pt-5">
        <p className="mb-4 text-sm text-muted">
          Choose how to send. Your enquiry opens in WhatsApp or your email app, ready for you to press <strong className="text-ink">Send</strong>.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" value="whatsapp" variant="whatsapp" size="lg" iconStart={<WhatsAppIcon />} className="max-sm:w-full">
            Send via WhatsApp
          </Button>
          {site.contact.email && (
            <Button type="submit" value="email" variant="outline" size="lg" iconStart={<Mail />} className="max-sm:w-full">
              Send via Email
            </Button>
          )}
        </div>
      </div>
    </form>
  )
}
