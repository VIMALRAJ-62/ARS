import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface Crumb {
  label: string
  /** Omit for the current page (last crumb). */
  to?: string
}

interface BreadcrumbsProps {
  items: Crumb[]
  tone?: 'dark' | 'light'
  className?: string
}

/** Breadcrumb trail; the last item is the current page. */
export function Breadcrumbs({ items, tone = 'dark', className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn('flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm', tone === 'dark' ? 'text-on-navy-faint' : 'text-muted')}>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 opacity-70" />}
              {item.to && !last ? (
                <Link
                  to={item.to}
                  className={cn('underline-offset-4 hover:underline', tone === 'dark' ? 'hover:text-white' : 'hover:text-ink')}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={tone === 'dark' ? 'text-on-navy-soft' : 'text-ink'}>
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
