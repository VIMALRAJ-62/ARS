import { useState } from 'react'
import { Camera } from 'lucide-react'
import { cn } from '@/utils/cn'

export type AspectRatio = '1/1' | '4/3' | '3/2' | '16/9' | '21/9' | '3/4'

interface ImageFrameProps {
  /** Omit (or leave undefined) to show the placeholder. */
  src?: string
  srcSet?: string
  sizes?: string
  alt: string
  ratio?: AspectRatio
  /** 'cover' for photos, 'contain' for cut-out product shots. */
  fit?: 'cover' | 'contain'
  /** Above-the-fold images: load eagerly with high fetch priority. */
  priority?: boolean
  width?: number
  height?: number
  placeholderLabel?: string
  /** 'light' placeholder for white/grey sections, 'dark' for navy sections. */
  placeholderTone?: 'light' | 'dark'
  className?: string
  imgClassName?: string
}

const ratios: Record<AspectRatio, string> = {
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '16/9': 'aspect-video',
  '21/9': 'aspect-[21/9]',
  '3/4': 'aspect-[3/4]',
}

/**
 * Fixed-ratio image container.
 * - Reserves space up front (no layout shift).
 * - Lazy-loads by default.
 * - Falls back to a clearly labelled placeholder when there is no image
 *   or the file fails to load, so layouts never break.
 *
 * To replace a placeholder later, set `src` on the data record; no
 * component changes are needed.
 */
export function ImageFrame({
  src,
  srcSet,
  sizes,
  alt,
  ratio = '4/3',
  fit = 'cover',
  priority = false,
  width,
  height,
  placeholderLabel = 'Product photo coming soon',
  placeholderTone = 'light',
  className,
  imgClassName,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <div className={cn('relative overflow-hidden', ratios[ratio], className)}>
      {showImage ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={cn(
            'size-full',
            // cover photos get a neutral tint while loading; contain (cut-outs/logos) stay transparent
            fit === 'cover' ? 'bg-surface-2 object-cover' : 'object-contain p-4',
            imgClassName,
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            'flex size-full flex-col items-center justify-center gap-2 text-center',
            placeholderTone === 'light'
              ? 'bg-surface-2 text-muted [background-image:repeating-linear-gradient(135deg,transparent_0_14px,rgb(16_28_44/0.025)_14px_28px)]'
              : 'bg-navy-800 text-on-navy-faint',
          )}
        >
          <Camera aria-hidden="true" className="size-7 opacity-70" strokeWidth={1.5} />
          <span aria-hidden="true" className="px-4 text-xs font-medium">
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  )
}
