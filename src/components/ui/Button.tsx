import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'whatsapp' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 font-semibold leading-none ' +
  'transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out ' +
  'disabled:pointer-events-none disabled:opacity-55 aria-disabled:pointer-events-none aria-disabled:opacity-55'

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-cta text-cta-fg hover:bg-cta-hover hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgb(240_120_36/0.35)]',
  secondary: 'border-transparent bg-navy text-white hover:bg-steel hover:-translate-y-0.5',
  outline: 'border-navy bg-transparent text-navy hover:bg-navy hover:text-white',
  'outline-light': 'border-white bg-transparent text-white hover:bg-white hover:text-navy',
  whatsapp: 'border-transparent bg-whatsapp text-white hover:brightness-110 hover:-translate-y-0.5',
  ghost: 'border-transparent bg-transparent text-brand-strong hover:text-brand-strong-hover px-0!',
}

// min-h keeps every size at or above the 44px touch-target guideline except `sm` (40px, desktop toolbars).
const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-[13px]',
  md: 'min-h-12 px-6 text-[15px]',
  lg: 'min-h-14 px-7 text-base',
}

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Show a trailing arrow that nudges right on hover (matches the design's "→"). */
  arrow?: boolean
  iconStart?: ReactNode
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type AsButton = CommonProps & Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps> & { to?: never; href?: never }
type AsLink = CommonProps & Omit<LinkProps, keyof CommonProps> & { to: LinkProps['to']; href?: never }
type AsAnchor = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps> & { href: string; to?: never; external?: boolean }

export type ButtonProps = AsButton | AsLink | AsAnchor

/**
 * One button component for every call to action.
 * - `to`   → internal route (React Router <Link>)
 * - `href` → external/tel/mailto/WhatsApp link (<a>)
 * - neither → <button>
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', arrow, iconStart, fullWidth, className, children, ...rest } = props
  const classes = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)
  const content = (
    <>
      {iconStart && (
        <span aria-hidden="true" className="shrink-0 [&>svg]:size-[1.15em]">
          {iconStart}
        </span>
      )}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-[1.05em] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={2.25}
        />
      )}
    </>
  )

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link className={classes} {...(rest as Omit<AsLink, keyof CommonProps>)}>
        {content}
      </Link>
    )
  }

  if ('href' in rest && rest.href !== undefined) {
    const { external, ...anchorProps } = rest as Omit<AsAnchor, keyof CommonProps>
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a className={classes} {...externalProps} {...anchorProps}>
        {content}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  }

  const { type = 'button', ...buttonProps } = rest as Omit<AsButton, keyof CommonProps>
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
