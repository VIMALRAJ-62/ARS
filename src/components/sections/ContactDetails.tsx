import type { ReactNode } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { PostalAddress } from '@/components/ui/PostalAddress'
import { site } from '@/config/site'
import { mailHref, telHref, whatsappHref } from '@/utils/contact'

function Item({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 rounded-lg border border-line bg-white p-4">
      <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-navy text-brand [&>svg]:size-5">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-steel">{label}</p>
        <div className="mt-1 text-[15px] text-ink">{children}</div>
      </div>
    </li>
  )
}

const linkCls = 'font-semibold text-ink underline-offset-4 hover:text-brand-strong hover:underline break-words'

/** Contact methods from site config. WhatsApp and email first — the owner's preferred channels. */
export function ContactDetails() {
  const { contact } = site
  const email = mailHref()
  return (
    <ul className="space-y-3">
      <Item icon={<WhatsAppIcon />} label="WhatsApp">
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={linkCls}>
          Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span className="block text-sm text-muted">{contact.phoneDisplay}</span>
      </Item>
      {email && (
        <Item icon={<Mail />} label="Email">
          <a href={email} className={linkCls}>
            {contact.email}
          </a>
        </Item>
      )}
      <Item icon={<Phone />} label="Office phone">
        <a href={telHref()} className={linkCls}>
          {contact.phoneDisplay}
        </a>
      </Item>
      {contact.hours && (
        <Item icon={<Clock />} label="Business hours">
          {contact.hours.map((h) => (
            <span key={h.days} className="block">
              {h.days}: <strong className="font-semibold">{h.hours}</strong>
            </span>
          ))}
        </Item>
      )}
      {contact.address && (
        <Item icon={<MapPin />} label="Address">
          <PostalAddress />
        </Item>
      )}
    </ul>
  )
}
