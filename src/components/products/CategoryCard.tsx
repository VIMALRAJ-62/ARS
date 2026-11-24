import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ImageFrame } from '@/components/ui/ImageFrame'
import type { Category } from '@/types/catalogue'

interface CategoryCardProps {
  category: Category
  /** Heading level inside the card, to keep the page outline correct. */
  headingLevel?: 'h2' | 'h3'
}

/** Clickable category card: image, name, short description, arrow. The whole card is one link. */
export function CategoryCard({ category, headingLevel: Heading = 'h3' }: CategoryCardProps) {
  return (
    <Link
      to={`/products/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-card-hover focus-visible:-translate-y-1"
    >
      <ImageFrame
        src={category.image?.src}
        alt={category.image?.alt ?? ''}
        width={category.image?.width}
        height={category.image?.height}
        ratio="21/9"
        placeholderLabel="Category photo coming soon"
        className="border-b border-line"
        imgClassName="transition-transform duration-500 ease-out-soft group-hover:scale-105"
      />
      {/* Text pinned to the top (titles align across cards), arrow pinned bottom-right */}
      <div className="flex flex-1 justify-between gap-4 p-5">
        <div className="self-start">
          <Heading className="text-lg font-bold text-ink">{category.label}</Heading>
          {category.summary && <p className="mt-1.5 text-sm leading-relaxed text-muted">{category.summary}</p>}
        </div>
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 self-end items-center justify-center rounded-full bg-cta text-cta-fg transition-[background-color,transform] duration-200 group-hover:translate-x-0.5 group-hover:bg-cta-hover"
        >
          <ArrowRight className="size-4" strokeWidth={2.5} />
        </span>
      </div>
    </Link>
  )
}
