import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface TagProps {
  children: ReactNode
  tone?: 'navy' | 'brand' | 'neutral'
  className?: string
}

const tones = {
  navy: 'bg-navy text-white',
  brand: 'bg-cta text-cta-fg',
  neutral: 'bg-surface text-steel border border-line',
}

/** Small uppercase label, e.g. the category tag on product cards. */
export function Tag({ children, tone = 'navy', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.06em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
