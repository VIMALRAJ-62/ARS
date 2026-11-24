import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { enquiryPath } from '@/config/site'
import { whatsappHref } from '@/utils/contact'

interface CtaBandProps {
  title: ReactNode
  lead?: ReactNode
  /** Override the default actions (Send an Enquiry + WhatsApp). */
  actions?: ReactNode
  id?: string
}

/** Navy enquiry banner used at the foot of pages. */
export function CtaBand({ title, lead, actions, id = 'enquire-cta' }: CtaBandProps) {
  return (
    <section aria-labelledby={`${id}-title`} className="border-t-4 border-brand bg-navy-800">
      <div className="container-site py-14 text-center md:py-16">
        <h2 id={`${id}-title`} className="text-[clamp(1.6rem,3.4vw,2.125rem)] font-bold text-white">
          {title}
        </h2>
        {lead && <p className="mx-auto mt-3 max-w-2xl text-on-navy-soft md:text-lg">{lead}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {actions ?? (
            <>
              <Button to={enquiryPath} arrow>
                Send an Enquiry
              </Button>
              <Button href={whatsappHref()} external variant="outline-light" iconStart={<WhatsAppIcon />}>
                WhatsApp Us
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
