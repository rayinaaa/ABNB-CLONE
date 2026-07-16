import { Share, Heart, Star } from 'lucide-react'

interface ListingHeaderProps {
  title: string
  rating: number
  reviewCount: number
  location: string
  isSuperhost: boolean
}

export default function ListingHeader({
  title,
  rating,
  reviewCount,
  location,
  isSuperhost,
}: ListingHeaderProps) {
  return (
    <section className="pt-6 pb-6" aria-labelledby="listing-title">
      {/* H1 Title */}
      <h1
        id="listing-title"
        className="text-title-h1 font-semibold text-neutral-900 tracking-tight"
      >
        {title}
      </h1>

      {/* Meta Row */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-y-3 text-sm">
        <div className="flex flex-wrap items-center gap-1.5 text-neutral-900">
          <span className="font-semibold flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-neutral-900 shrink-0" />
            {rating.toFixed(2)}
          </span>
          <span className="text-neutral-500">·</span>
          <a
            href="#reviews"
            className="underline font-semibold hover:text-black transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
          >
            {reviewCount} reviews
          </a>
          <span className="text-neutral-500">·</span>
          
          {isSuperhost && (
            <>
              <span className="text-neutral-800 font-normal">Superhost</span>
              <span className="text-neutral-500">·</span>
            </>
          )}

          <a
            href="#location"
            className="underline font-semibold hover:text-black transition-colors duration-150 text-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
          >
            {location}
          </a>
        </div>

        {/* Action Button Links (Share / Save) */}
        <div className="flex items-center gap-4 text-neutral-900">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg py-2 px-3 text-sm font-semibold hover:bg-neutral-50 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
          >
            <Share className="h-4.5 w-4.5" />
            <span className="underline">Share</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg py-2 px-3 text-sm font-semibold hover:bg-neutral-50 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
          >
            <Heart className="h-4.5 w-4.5" />
            <span className="underline">Save</span>
          </button>
        </div>
      </div>
    </section>
  )
}
