import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { Eyebrow } from './Eyebrow'

interface SectionHeadingProps {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  align?: 'start' | 'center'
  tone?: 'light' | 'dark'
  /** Heading level — keep the page outline correct (one h1 per page). */
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
}

/** Eyebrow + heading + optional lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'start',
  tone = 'light',
  as: Heading = 'h2',
  id,
  className,
}: SectionHeadingProps) {
  const center = align === 'center'
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <Eyebrow tone={tone} align={align} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        id={id}
        className={cn(
          'font-bold tracking-tight',
          Heading === 'h1' ? 'text-[clamp(2.25rem,6vw,3.75rem)]' : 'text-[clamp(1.75rem,3.6vw,2.25rem)]',
          tone === 'dark' ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </Heading>
      {lead && (
        <p className={cn('mt-4 text-base md:text-lg', tone === 'dark' ? 'text-on-navy-soft' : 'text-muted')}>{lead}</p>
      )}
    </div>
  )
}
