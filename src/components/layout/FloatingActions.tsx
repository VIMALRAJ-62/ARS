import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { cn } from '@/utils/cn'
import { whatsappHref } from '@/utils/contact'

const SHOW_AFTER_PX = 600

/** Bottom-right shortcuts: WhatsApp enquiry (always) and back-to-top (after scrolling). */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setShowTop(window.scrollY > SHOW_AFTER_PX))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    // Return keyboard focus to the top of the page as well.
    document.querySelector<HTMLElement>('#main')?.focus({ preventScroll: true })
  }

  return (
    // Landmark so screen-reader users can find these shortcuts by region.
    <aside aria-label="Quick actions" className="pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-7 md:right-7">
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={cn(
          'pointer-events-auto inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-navy text-white shadow-card-hover',
          'transition-[opacity,transform,background-color] duration-200 hover:bg-steel',
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none! translate-y-3 opacity-0',
        )}
      >
        <ArrowUp aria-hidden="true" className="size-5" />
      </button>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp (opens in a new tab)"
        className="pointer-events-auto inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-card-hover transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </aside>
  )
}
