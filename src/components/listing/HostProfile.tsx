import { memo } from 'react'
import { Award, ShieldCheck, MessageSquare, Clock } from 'lucide-react'

interface HostProfileProps {
  name: string
  avatarUrl?: string
  superhost: boolean
  joinedDate: string
  reviewsCount: number
  rating: number
  responseTime: string
  responseRate: string
  about: string
}

const HostProfile = memo(function HostProfile({
  name,
  avatarUrl,
  superhost,
  joinedDate,
  reviewsCount,
  rating,
  responseTime,
  responseRate,
  about,
}: HostProfileProps) {
  return (
    <section aria-labelledby="host-profile-title">
      <h2
        id="host-profile-title"
        className="text-title-h2 font-semibold text-neutral-900 mb-6 tracking-tight"
      >
        Meet your Host
      </h2>

      {/* Host Profile Info Card grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 bg-neutral-50 rounded-3xl p-6 md:p-8 border border-neutral-200">
        
        {/* Left Card: Host Avatar and Stats badge */}
        <div className="md:col-span-1 flex flex-col items-center bg-white rounded-2xl p-6 border border-neutral-200 text-center max-w-[280px] mx-auto md:mx-0 w-full">
          {/* Avatar and Superhost Badge */}
          <div className="relative h-24 w-24 shrink-0 mb-4">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={`Avatar of host ${name}`}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full text-2xl font-bold text-neutral-500 bg-neutral-300">
                {name[0]}
              </div>
            )}
            {superhost && (
              <div className="absolute bottom-0 right-0 rounded-full bg-brand p-1.5 text-white shadow-sm">
                <Award className="h-5 w-5 fill-current" />
              </div>
            )}
          </div>

          <h3 className="text-title-h2 font-bold text-neutral-900">{name}</h3>
          <p className="text-detail-sm text-neutral-800 mt-1 font-normal">Host since {joinedDate}</p>
          <span className="text-xs text-neutral-500 font-semibold flex items-center gap-1 mt-2.5">
            <ShieldCheck className="h-4 w-4 text-brand fill-brand-light" /> Identity Verified
          </span>

          <hr className="w-full border-neutral-200 my-4" />

          {/* Stats columns */}
          <div className="grid grid-cols-3 gap-2 w-full text-left">
            <div>
              <span className="block text-lg font-bold text-neutral-900">{reviewsCount}</span>
              <span className="text-[10px] uppercase font-bold text-neutral-500">Reviews</span>
            </div>
            <div>
              <span className="block text-lg font-bold text-neutral-900">★ {rating.toFixed(2)}</span>
              <span className="text-[10px] uppercase font-bold text-neutral-500">Rating</span>
            </div>
            <div>
              <span className="block text-lg font-bold text-neutral-900">6</span>
              <span className="text-[10px] uppercase font-bold text-neutral-500">Years hosting</span>
            </div>
          </div>
        </div>

        {/* Right Details: Biography & Contact parameters */}
        <div className="md:col-span-2 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h4 className="text-title-h3 font-semibold text-neutral-900">About {name}</h4>
            <p className="text-body-md text-neutral-800 font-normal leading-relaxed">
              {about}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm text-neutral-900 font-normal">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4.5 w-4.5 text-neutral-700" />
                <span>Response rate: {responseRate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4.5 w-4.5 text-neutral-700" />
                <span>Response time: {responseTime}</span>
              </div>
            </div>
          </div>

          {/* Contact Host button */}
          <div className="pt-4 border-t border-neutral-200 md:border-none">
            <button
              type="button"
              className="btn-secondary-airbnb font-semibold py-3 px-6 text-sm"
            >
              Contact Host
            </button>
            <p className="text-xs text-neutral-500 mt-3 font-normal max-w-[400px]">
              To protect your payment, never transfer money or communicate outside of the Airbnb website or app.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
})

export default HostProfile
