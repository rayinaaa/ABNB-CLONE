import { useState } from 'react'
import { Award, MapPin, Key, ChevronRight, ChevronUp } from 'lucide-react'

interface HostDetails {
  name: string
  avatarUrl?: string
  superhost: boolean
  joinedDate: string
}

interface PropertyInfoProps {
  host: HostDetails
  category: string
  guestsCount: number
  bedroomsCount: number
  bedsCount: number
  bathroomsCount: number
  description: string
  shortSummary?: string
}

export default function PropertyInfo({
  host,
  category,
  guestsCount,
  bedroomsCount,
  bedsCount,
  bathroomsCount,
  description,
  shortSummary,
}: PropertyInfoProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const paragraphs = description.split('\n\n')
  const shouldShowToggle = paragraphs.length > 2
  const displayedParagraphs = isExpanded ? paragraphs : paragraphs.slice(0, 2)

  return (
    <article className="space-y-6" aria-label="Listing descriptions">
      {/* Host details and title block */}
      <div className="flex items-center justify-between pb-6">
        <div>
          <h2 className="text-title-h2 font-semibold text-neutral-900 tracking-tight">
            {category} hosted by {host.name}
          </h2>
          {shortSummary && (
            <p className="mt-1 text-sm text-neutral-500 font-medium">
              {shortSummary}
            </p>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-neutral-800">
            <span>{guestsCount} guests</span>
            <span>·</span>
            <span>{bedroomsCount} bedrooms</span>
            <span>·</span>
            <span>{bedsCount} beds</span>
            <span>·</span>
            <span>{bathroomsCount} bathrooms</span>
          </div>
        </div>
        <div className="h-12 w-12 shrink-0 rounded-full bg-neutral-200">
          {host.avatarUrl ? (
            <img
              src={host.avatarUrl}
              alt={`Avatar of host ${host.name}`}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full text-neutral-500 bg-neutral-300 font-bold">
              {host.name[0]}
            </div>
          )}
        </div>
      </div>

      <hr className="border-neutral-200 my-6" />

      {/* Feature Highlighting Grid (Superhost, Key Check-in, Location) */}
      <div className="space-y-6 py-2" role="group" aria-label="Key property attributes">
        <div className="flex items-start gap-5">
          <Award className="h-6 w-6 mt-0.5 text-neutral-800 shrink-0" />
          <div>
            <h3 className="text-title-h3 font-semibold text-neutral-900">
              {host.name} is a Superhost
            </h3>
            <p className="text-detail-sm text-neutral-800 mt-0.5 font-normal leading-relaxed">
              Superhosts are experienced, highly rated hosts who are committed to providing great stays.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-5">
          <MapPin className="h-6 w-6 mt-0.5 text-neutral-800 shrink-0" />
          <div>
            <h3 className="text-title-h3 font-semibold text-neutral-900">
              Great location
            </h3>
            <p className="text-detail-sm text-neutral-800 mt-0.5 font-normal leading-relaxed">
              95% of recent guests gave the location a 5-star rating.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-5">
          <Key className="h-6 w-6 mt-0.5 text-neutral-800 shrink-0" />
          <div>
            <h3 className="text-title-h3 font-semibold text-neutral-900">
              Great check-in experience
            </h3>
            <p className="text-detail-sm text-neutral-800 mt-0.5 font-normal leading-relaxed">
              100% of recent guests gave the check-in process a 5-star rating.
            </p>
          </div>
        </div>
      </div>

      <hr className="border-neutral-200 my-6" />

      {/* Property Narrative Text Block */}
      <div className="py-2">
        <div className="space-y-4 text-neutral-800 text-body-md font-normal max-w-[700px]">
          {displayedParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        {shouldShowToggle && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-6 flex items-center gap-1 underline font-semibold text-neutral-900 hover:text-black transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
          >
            <span>{isExpanded ? 'Show less' : 'Show more'}</span>
            {isExpanded ? (
              <ChevronUp className="h-4.5 w-4.5 stroke-[3]" />
            ) : (
              <ChevronRight className="h-4.5 w-4.5 stroke-[3]" />
            )}
          </button>
        )}
      </div>
    </article>
  )
}
