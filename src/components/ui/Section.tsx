import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'white' | 'surface' | 'navy'
type Spacing = 'none' | 'sm' | 'md' | 'lg'

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  tone?: Tone
  spacing?: Spacing
  /** Wrap children in the 1200px site container (default true). */
  contained?: boolean
  children: ReactNode
}

const tones: Record<Tone, string> = {
  white: 'bg-white',
  surface: 'bg-surface',
  navy: 'bg-navy text-on-navy-soft [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white',
}

const spacings: Record<Spacing, string> = {
  none: '',
  sm: 'py-10 md:py-12',
  md: 'py-14 md:py-20',
  lg: 'py-16 md:py-24',
}

/** Full-width page band with consistent vertical rhythm. */
export function Section({ tone = 'white', spacing = 'md', contained = true, className, children, ...rest }: SectionProps) {
  return (
    <section className={cn(tones[tone], spacings[spacing], className)} {...rest}>
      {contained ? <div className="container-site">{children}</div> : children}
    </section>
  )
}
