import { useRef, useState } from 'react'
import { Info, Maximize2, X } from 'lucide-react'
import { ImageFrame } from '@/components/ui/ImageFrame'
import type { ProductImage } from '@/types/catalogue'
import { cn } from '@/utils/cn'

interface ProductGalleryProps {
  images: ProductImage[]
  productName: string
}

/**
 * Product image with click-to-enlarge (native <dialog>: focus is trapped,
 * Escape closes, focus returns to the trigger). Thumbnails appear with 2+ images.
 * With no images, shows the standard "photo coming soon" placeholder.
 */
export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [index, setIndex] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const current = images[index]

  if (!current) {
    return (
      <ImageFrame
        alt={`${productName} — photo coming soon`}
        // Shorter than a real photo frame so an empty placeholder doesn't dominate the page.
        ratio="4/3"
        className="rounded-lg border border-line"
        placeholderLabel="Product photo coming soon"
      />
    )
  }

  const isIllustration = current.kind === 'illustration'

  return (
    <div>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Enlarge image: ${current.alt}`}
        className={cn(
          'group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line',
          isIllustration ? 'bg-illustration' : 'bg-white',
        )}
      >
        <ImageFrame
          src={current.src}
          srcSet={current.srcSet}
          // Gallery column is ~5/12 of the 1200px container on desktop, full width below
          sizes="(min-width: 1024px) 470px, 92vw"
          alt={current.alt}
          width={current.width}
          height={current.height}
          // Illustrations are drawn at 4:3, so they fill the frame exactly
          ratio={isIllustration ? '4/3' : '1/1'}
          fit="contain"
          priority
          imgClassName={cn('transition-transform duration-500 group-hover:scale-[1.03]', isIllustration && 'p-0!')}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-navy/85 px-2.5 py-1.5 text-xs font-semibold text-white"
        >
          <Maximize2 className="size-3.5" /> Enlarge
        </span>
      </button>

      {isIllustration && (
        <p className="mt-2.5 flex items-start gap-1.5 text-[13px] leading-snug text-muted">
          <Info aria-hidden="true" className="mt-px size-4 shrink-0" />
          Illustration of the product type — the actual part may look different. Product photo coming soon.
        </p>
      )}

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="More images">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}: ${img.alt}`}
                aria-current={i === index}
                className={cn(
                  'block w-full overflow-hidden rounded-md border-2 bg-white',
                  i === index ? 'border-brand' : 'border-line hover:border-line-strong',
                )}
              >
                <ImageFrame src={img.src} srcSet={img.srcSet} sizes="100px" alt="" ratio="1/1" fit="contain" imgClassName="p-1!" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={current.alt}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        className="m-auto max-h-[92vh] max-w-[min(92vw,960px)] overflow-visible bg-transparent p-0 backdrop:bg-navy/85 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative">
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            // Fill the viewport while keeping the aspect ratio (fits both width and height).
            style={
              current.width && current.height
                ? { width: `min(92vw, 960px, calc(86vh * ${current.width / current.height}))` }
                : undefined
            }
            className="h-auto max-h-[86vh] rounded-lg bg-white object-contain shadow-card-hover"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close enlarged image"
            autoFocus
            className="absolute -right-3 -top-3 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-card-hover hover:bg-surface"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
      </dialog>
    </div>
  )
}
