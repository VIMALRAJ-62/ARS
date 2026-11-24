import type { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface ControlProps {
  id: string
  'aria-invalid': boolean
  'aria-describedby'?: string
  'aria-required'?: boolean
  className: string
}

interface FormFieldProps {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  /** Render the control with the accessibility props wired up. */
  children: (control: ControlProps) => ReactNode
}

export const controlBase =
  'w-full rounded-md border-2 bg-white px-3.5 text-[15px] text-ink placeholder:text-muted transition-colors focus:outline-none focus:border-navy'

/** Label + control + hint + error, with aria-invalid / aria-describedby wired. */
export function FormField({ id, label, required, hint, error, className, children }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-brand-strong" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="mb-1.5 text-[13px] text-muted">
          {hint}
        </p>
      )}
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': describedBy,
        'aria-required': required || undefined,
        className: cn(controlBase, error ? 'border-danger' : 'border-line hover:border-line-strong'),
      })}
      {error && (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-danger">
          <CircleAlert aria-hidden="true" className="mt-px size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
