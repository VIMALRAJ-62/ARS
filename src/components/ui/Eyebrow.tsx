import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface EyebrowProps {
  children: ReactNode
  /** 'dark' = on navy (bright brand orange), 'light' = on white/grey (accessible darker orange). */
  tone?: 'dark' | 'light'
  /** Leading rule, as in the design ("—— OUR PRODUCT RANGE"). */
  rule?: boolean
  align?: 'start' | 'center'
  className?: string
  as?: 'p' | 'span' | 'div'
}

/** Small uppercase label above section headings. */
export function Eyebrow({ children, tone = 'light', rule = true, align = 'start', className, as: Tag = 'p' }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        'flex items-center gap-3 text-[13px] font-bold uppercase leading-none tracking-[0.08em]',
        tone === 'dark' ? 'text-brand' : 'text-brand-strong',
        align === 'center' && 'justify-center',
        className,
      )}
    >
      {rule && <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-current" />}
      {children}
      {rule && align === 'center' && <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-current" />}
    </Tag>
  )
}
