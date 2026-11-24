import type { ComponentType, ReactNode, SVGProps } from 'react'
import { Link } from 'react-router'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from '@/components/ui/BrandIcons'
import { Logo } from '@/components/ui/Logo'
import { enquiryPath, mainNav, site, type SocialLinks } from '@/config/site'
import { categories } from '@/data/categories'
import { mailHref, telHref, whatsappHref } from '@/utils/contact'

const socialMeta: Record<keyof SocialLinks, { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }> = {
  facebook: { label: 'Facebook', Icon: FacebookIcon },
  instagram: { label: 'Instagram', Icon: InstagramIcon },
  youtube: { label: 'YouTube', Icon: YouTubeIcon },
  linkedin: { label: 'LinkedIn', Icon: LinkedInIcon },
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-sm font-bold uppercase tracking-[0.08em] text-white">{title}</h2>
      {children}
    </div>
  )
}

const footerLink = 'inline-flex min-h-8 items-center text-[15px] text-on-navy-muted transition-colors hover:text-brand'

export function SiteFooter() {
  const year = new Date().getFullYear()
  const { contact } = site
  const email = mailHref()
  const socials = (Object.keys(socialMeta) as (keyof SocialLinks)[]).filter((k) => site.social[k])

  return (
    <footer className="bg-navy text-on-navy-muted">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.25fr] lg:gap-10">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-6 text-[15px] leading-relaxed">{site.description}</p>
        </div>

        <Column title="Quick Links">
          <ul className="space-y-1.5">
            {mainNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={footerLink}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to={enquiryPath} className={footerLink}>
                Enquire Now
              </Link>
            </li>
          </ul>
        </Column>

        <Column title="Our Products">
          <ul className="space-y-1.5">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/products/${c.slug}`} className={footerLink}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Get in Touch">
          <ul className="space-y-3.5 text-[15px]">
            <li>
              <a href={telHref()} className="group inline-flex items-start gap-3 hover:text-brand">
                <Phone aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-brand" />
                <span>
                  <span className="sr-only">Phone: </span>
                  {contact.phoneDisplay}
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-3 hover:text-brand"
              >
                <WhatsAppIcon className="mt-0.5 size-4.5 shrink-0 text-brand" />
                <span>
                  Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
            {email && (
              <li>
                <a href={email} className="inline-flex items-start gap-3 break-all hover:text-brand">
                  <Mail aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-brand" />
                  {contact.email}
                </a>
              </li>
            )}
            {contact.address && (
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-brand" />
                <address className="not-italic">
                  {contact.address.line1}
                  {contact.address.line2 && <>, {contact.address.line2}</>}
                  <br />
                  {contact.address.city}, {contact.address.state} {contact.address.postalCode}
                </address>
              </li>
            )}
            {contact.hours && (
              <li className="flex items-start gap-3">
                <Clock aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-brand" />
                <span>
                  {contact.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.hours}
                    </span>
                  ))}
                </span>
              </li>
            )}
          </ul>

          {socials.length > 0 && (
            <div className="mt-7">
              <h3 className="mb-3 font-sans text-sm font-bold uppercase tracking-[0.08em] text-white">Follow Us</h3>
              <ul className="flex gap-2.5">
                {socials.map((k) => {
                  const { label, Icon } = socialMeta[k]
                  return (
                    <li key={k}>
                      <a
                        href={site.social[k]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${site.name} on ${label} (opens in a new tab)`}
                        className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand hover:text-navy"
                      >
                        <Icon className="size-4.5" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </Column>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-on-navy-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
            {site.gstin && (
              <>
                <span aria-hidden="true" className="mx-2.5 opacity-60">
                  |
                </span>
                <span className="whitespace-nowrap">
                  <abbr title="Goods and Services Tax Identification Number" className="no-underline">
                    GSTIN
                  </abbr>
                  : {site.gstin}
                </span>
              </>
            )}
          </p>
          <p>{site.footerStrapline}</p>
        </div>
      </div>
    </footer>
  )
}
