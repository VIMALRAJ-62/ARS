import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { enquiryPath, mainNav, site } from '@/config/site'
import { categories } from '@/data/categories'
import { cn } from '@/utils/cn'
import { telHref, whatsappHref } from '@/utils/contact'

const linkBase =
  'relative inline-flex items-center py-2 text-[15px] font-semibold text-white transition-colors ' +
  'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand ' +
  'after:transition-transform after:duration-200 hover:after:scale-x-100'
const linkActive = 'after:scale-x-100'

/* ------------------------------------------------------------------ */
/* Desktop "Products" disclosure: link to /products + toggle button     */
/* ------------------------------------------------------------------ */
function ProductsMenu() {
  const { pathname } = useLocation()
  // Menu is "open for" the path it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const panelId = useId()
  const wrapRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  const show = () => {
    window.clearTimeout(closeTimer.current)
    setOpenOn(pathname)
  }
  const hide = () => setOpenOn(null)
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(hide, 120)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hide()
        buttonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) hide()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return (
    <li
      ref={wrapRef}
      className="relative flex items-center"
      // Hover-to-open for real mice only; touch taps go through the toggle button's click.
      onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && hideSoon()}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) hide()
      }}
    >
      <NavLink to="/products" className={({ isActive }) => cn(linkBase, isActive && linkActive)}>
        Products
      </NavLink>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Product categories"
        onClick={() => (open ? hide() : show())}
        className="-mr-2 ml-0.5 inline-flex size-8 items-center justify-center rounded-md text-white hover:text-brand"
      >
        <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4"
      >
        <ul className="rounded-[10px] border border-white/10 bg-steel p-2 shadow-card-hover">
          <li>
            <Link
              to="/products"
              className="flex items-center justify-between rounded-sm px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-brand/15 hover:text-brand"
            >
              All products
            </Link>
          </li>
          <li aria-hidden="true" className="mx-3.5 my-1 h-px bg-white/10" />
          {categories.map((c) => (
            <li key={c.id}>
              <NavLink
                to={`/products/${c.slug}`}
                className={({ isActive }) =>
                  cn(
                    'block rounded-sm px-3.5 py-2.5 text-sm font-medium hover:bg-brand/15 hover:text-brand',
                    isActive ? 'text-brand' : 'text-white',
                  )
                }
              >
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile / tablet menu                                                */
/* ------------------------------------------------------------------ */
function MobileMenu({ id, onClose }: { id: string; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Lock page scroll behind the open menu and move focus into it.
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  const item = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex min-h-12 items-center rounded-md px-3 text-lg font-semibold',
      isActive ? 'bg-white/5 text-brand' : 'text-white hover:bg-white/5',
    )

  return (
    <div
      id={id}
      ref={panelRef}
      className="fixed inset-x-0 bottom-0 top-(--header-height) z-40 overflow-y-auto border-t border-white/10 bg-navy lg:hidden"
    >
      <nav aria-label="Mobile" className="container-site py-6">
        <ul className="space-y-1">
          {mainNav.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === '/'} className={item} onClick={onClose}>
                {n.label}
              </NavLink>
              {'hasCategoryMenu' in n && (
                <ul className="mb-2 ml-3 mt-1 space-y-0.5 border-l border-white/10 pl-3">
                  {categories.map((c) => (
                    <li key={c.id}>
                      <NavLink
                        to={`/products/${c.slug}`}
                        onClick={onClose}
                        className={({ isActive }) =>
                          cn(
                            'flex min-h-11 items-center rounded-md px-3 text-[15px] font-medium',
                            isActive ? 'text-brand' : 'text-on-navy-muted hover:text-white',
                          )
                        }
                      >
                        {c.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-2">
          <Button to={enquiryPath} arrow fullWidth onClick={onClose}>
            Enquire Now
          </Button>
          <Button href={whatsappHref()} external variant="whatsapp" iconStart={<WhatsAppIcon />} fullWidth>
            WhatsApp Us
          </Button>
          <a
            href={telHref()}
            className="inline-flex min-h-12 items-center justify-center gap-2 font-semibold text-white sm:col-span-2"
          >
            <Phone aria-hidden="true" className="size-4 text-brand" />
            {site.contact.phoneDisplay}
          </a>
        </div>
      </nav>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
export function SiteHeader() {
  const { pathname } = useLocation()
  const [mobileOpenOn, setMobileOpenOn] = useState<string | null>(null)
  const mobileOpen = mobileOpenOn === pathname
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeMobile = () => setMobileOpenOn(null)

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpenOn(null)
        toggleRef.current?.focus()
      }
    }
    // Close if the viewport grows into the desktop layout.
    const mq = window.matchMedia('(min-width: 64rem)')
    const onMq = () => mq.matches && setMobileOpenOn(null)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy">
      <div className="container-site flex h-(--header-height) items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {mainNav.map((n) =>
              'hasCategoryMenu' in n ? (
                <ProductsMenu key={n.to} />
              ) : (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => cn(linkBase, isActive && linkActive)}>
                    {n.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Wrapper controls visibility: the Button's own display class would override `hidden`. */}
          <div className="hidden sm:block">
            <Button to={enquiryPath} size="sm" arrow>
              Enquire Now
            </Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            onClick={() => (mobileOpen ? closeMobile() : setMobileOpenOn(pathname))}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-white hover:text-brand lg:hidden"
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            {mobileOpen ? <X aria-hidden="true" className="size-7" /> : <Menu aria-hidden="true" className="size-7" />}
          </button>
        </div>
      </div>

      {mobileOpen && <MobileMenu id={menuId} onClose={closeMobile} />}
    </header>
  )
}
