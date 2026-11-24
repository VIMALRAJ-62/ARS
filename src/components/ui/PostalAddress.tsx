import { site } from '@/config/site'
import { cn } from '@/utils/cn'

/**
 * The company address from site config. While `placeholder` is set, a visible
 * "Example address" label makes clear it is not the real location.
 */
export function PostalAddress({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const a = site.contact.address
  if (!a) return null
  return (
    <address className={cn('not-italic', className)}>
      {a.placeholder && (
        <span
          className={cn(
            'mb-1 inline-block rounded-sm px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em]',
            tone === 'dark' ? 'bg-white/10 text-on-navy-soft' : 'bg-brand-tint text-brand-strong',
          )}
        >
          Example address — to be updated
        </span>
      )}
      <span className="block">
        {a.line1}
        {a.line2 && `, ${a.line2}`}
      </span>
      <span className="block">
        {a.city} – {a.postalCode}, {a.state}, {a.country}
      </span>
    </address>
  )
}
