import { Link } from 'react-router'
import { site } from '@/config/site'
import { cn } from '@/utils/cn'

interface LogoProps {
  /** 'onDark' = navy header/footer, 'onLight' = white backgrounds. */
  tone?: 'onDark' | 'onLight'
  size?: 'md' | 'lg'
  showTagline?: boolean
  /** Wrap in a link to the homepage (default true). */
  linked?: boolean
  className?: string
}

/**
 * Brand lockup: the octagon emblem from the supplied logo + live-text name.
 *
 * The full supplied artwork (with "ARS TRADERS" lettering) is navy-on-white and
 * disappears on the navy header, so the header/footer use the emblem only and
 * render the name as text (sharp at every size, readable by search engines).
 * The full artwork is available at /images/brand/logo-full-600.{webp,png}
 * for light backgrounds.
 */
export function Logo({ tone = 'onDark', size = 'md', showTagline = true, linked = true, className }: LogoProps) {
  const emblem = size === 'lg' ? 'size-16' : 'size-12'
  const lockup = (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <img
        src="/images/brand/logo-emblem-96.webp"
        srcSet="/images/brand/logo-emblem-96.webp 1x, /images/brand/logo-emblem-192.webp 2x"
        alt=""
        width={48}
        height={48}
        className={cn(emblem, 'shrink-0 object-contain')}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold tracking-tight',
            size === 'lg' ? 'text-[26px]' : 'text-[21px]',
            tone === 'onDark' ? 'text-white' : 'text-ink',
          )}
        >
          {site.nameLead}{' '}
          <span className={tone === 'onDark' ? 'text-brand' : 'text-brand-strong'}>{site.nameTail}</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1.5 text-[9.5px] font-semibold tracking-[0.3em]',
              tone === 'onDark' ? 'text-on-navy-muted' : 'text-muted',
            )}
          >
            {site.tagline}
          </span>
        )}
      </span>
    </span>
  )

  if (!linked) return lockup
  return (
    // Accessible name comes from the visible text (+ hidden "home"), so it always
    // contains what sighted users read (WCAG 2.5.3 Label in Name).
    <Link to="/" className="inline-flex rounded-md">
      {lockup}
      <span className="sr-only">, home</span>
    </Link>
  )
}
