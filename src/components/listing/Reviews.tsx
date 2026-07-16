import { memo } from 'react'
import { Star, Sparkles, ShieldCheck, Key, MessageSquare, MapPin, Tag } from 'lucide-react'

interface ReviewComment {
  authorName: string
  avatarUrl?: string
  date: string
  comment: string
}

interface ReviewsProps {
  rating: number
  reviewCount: number
  comments: ReviewComment[]
}

const Reviews = memo(function Reviews({ rating, reviewCount, comments }: ReviewsProps) {
  // Category ratings mock data based on listing scores
  const categoryRatings = [
    { name: 'Cleanliness', score: 5.0, ratingRatio: '100%', icon: Sparkles },
    { name: 'Accuracy', score: 4.9, ratingRatio: '98%', icon: ShieldCheck },
    { name: 'Check-in', score: 4.9, ratingRatio: '98%', icon: Key },
    { name: 'Communication', score: 5.0, ratingRatio: '100%', icon: MessageSquare },
    { name: 'Location', score: 4.9, ratingRatio: '98%', icon: MapPin },
    { name: 'Value', score: 4.8, ratingRatio: '96%', icon: Tag },
  ]

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="w-full">
      {/* 1. SECTION TITLE & METADATA */}
      <h2
        id="reviews-title"
        className="text-title-h2 font-semibold text-neutral-900 mb-8 flex items-center gap-2 tracking-tight"
      >
        <span>★ {rating.toFixed(2)}</span>
        <span className="text-neutral-500 font-normal">·</span>
        <span>{reviewCount} reviews</span>
      </h2>

      {/* 2. GUEST FAVOURITE PROMINENT SUMMARY BANNER */}
      <div className="border-y border-neutral-200 py-10 my-8 flex flex-col sm:flex-row items-center justify-around gap-8 text-center sm:text-left">
        {/* Left column: Overall Rating */}
        <div className="flex flex-col items-center">
          <span className="text-[54px] font-bold leading-none text-neutral-950 tracking-tighter">
            {rating.toFixed(2)}
          </span>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex text-neutral-950">
              <Star className="h-4 w-4 fill-current text-neutral-950" />
              <Star className="h-4 w-4 fill-current text-neutral-950" />
              <Star className="h-4 w-4 fill-current text-neutral-950" />
              <Star className="h-4 w-4 fill-current text-neutral-950" />
              <Star className="h-4 w-4 fill-current text-neutral-950" />
            </div>
          </div>
        </div>

        {/* Center column: Laureled Wreath Guest Favourite Badge */}
        <div className="flex items-center gap-6 max-w-[360px]">
          {/* Left Laurel Wreath SVG */}
          <svg className="h-[96px] w-[32px] text-neutral-950 shrink-0 select-none" viewBox="0 0 32 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M28 84C18 76 10 60 10 36C10 20 18 8 28 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M12 68C6 64 2 54 4 46" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M10 50C4 46 0 36 2 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M14 32C8 28 6 18 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>

          {/* Badge text */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-[20px] md:text-[22px] font-bold text-neutral-950 leading-none tracking-tight">
              Guest favourite
            </h3>
            <p className="text-xs text-neutral-500 mt-2 font-normal leading-relaxed">
              One of the most loved homes on Airbnb, based on ratings, reviews, and reliability
            </p>
          </div>

          {/* Right Laurel Wreath SVG */}
          <svg className="h-[96px] w-[32px] text-neutral-950 shrink-0 select-none" viewBox="0 0 32 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 84C14 76 22 60 22 36C22 20 14 8 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M20 68C26 64 30 54 28 46" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M22 50C28 46 32 36 30 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M18 32C24 28 26 18 22 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Right column: Reviews Count */}
        <div className="flex flex-col items-center">
          <span className="text-[54px] font-bold leading-none text-neutral-950 tracking-tighter">
            {reviewCount}
          </span>
          <span className="text-xs font-semibold text-neutral-950 underline mt-2 uppercase tracking-wide">
            Reviews
          </span>
        </div>
      </div>

      {/* 3. CATEGORY RATINGS PROGRESS BARS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-2 border-b border-neutral-200 pb-10 mb-10">
        {categoryRatings.map((cat, idx) => {
          const Icon = cat.icon
          return (
            <div key={idx} className="flex flex-col justify-between px-2 py-1 md:border-r last:border-none border-neutral-200">
              <div>
                <span className="text-xs text-neutral-500 font-medium">{cat.name}</span>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-base font-semibold text-neutral-950">{cat.score.toFixed(1)}</span>
                  <Icon className="h-4 w-4 text-neutral-800 shrink-0" />
                </div>
              </div>
              {/* Custom horizontal progress rating bar */}
              <div className="w-full bg-neutral-100 h-1 rounded-full mt-3 overflow-hidden">
                <div
                  className="bg-neutral-950 h-full rounded-full"
                  style={{ width: cat.ratingRatio }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* 4. INDIVIDUAL REVIEWS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10">
        {comments.map((comment, index) => (
          <article
            key={index}
            className="space-y-3.5"
            aria-label={`Review by ${comment.authorName}`}
          >
            {/* Reviewer avatar and metadata */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-full bg-neutral-200">
                {comment.avatarUrl ? (
                  <img
                    src={comment.avatarUrl}
                    alt={`Avatar of reviewer ${comment.authorName}`}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full text-xs font-semibold text-neutral-500 bg-neutral-300">
                    {comment.authorName[0]}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-title-h3 font-semibold text-neutral-900 leading-none">
                  {comment.authorName}
                </h3>
                <span className="text-detail-sm text-neutral-800 mt-1 block">
                  {comment.date}
                </span>
              </div>
            </div>

            {/* Comment text */}
            <p className="text-detail-sm text-neutral-900 font-normal leading-relaxed">
              {comment.comment}
            </p>
          </article>
        ))}
      </div>

      {/* Show all reviews trigger */}
      <button
        type="button"
        className="mt-8 btn-secondary-airbnb py-3.5 px-6 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-950 focus-visible:outline-offset-2"
      >
        Show all {reviewCount} reviews
      </button>
    </section>
  )
})

export default Reviews
