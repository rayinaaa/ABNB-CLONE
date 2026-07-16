import { memo } from 'react'
import AmenityIcon from '@/components/ui/AmenityIcon'

interface AmenityItem {
  name: string
  available: boolean
  icon: string
}

interface AmenitiesProps {
  items: AmenityItem[]
  totalCount?: number
  onShowAll?: () => void
}

const Amenities = memo(function Amenities({ items, totalCount, onShowAll }: AmenitiesProps) {
  return (
    <section aria-labelledby="amenities-title">
      {/* Section Header */}
      <h2
        id="amenities-title"
        className="text-title-h2 font-semibold text-neutral-900 mb-6 tracking-tight"
      >
        What this place offers
      </h2>

      {/* Grid of Amenities - structured as 2 columns on desktop with wide gap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-20">
        {items.map((item, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 text-body-md font-normal ${
              item.available ? 'text-neutral-900' : 'text-neutral-500 line-through'
            }`}
          >
            <AmenityIcon
              name={item.icon}
              className={`h-6 w-6 shrink-0 flex items-center justify-center ${
                item.available ? 'text-neutral-800' : 'text-neutral-400'
              }`}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {/* Show All Trigger using secondary button styling */}
      <button
        type="button"
        onClick={onShowAll}
        className="mt-8 btn-secondary-airbnb py-3.5 px-6 font-semibold cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 focus-visible:outline-offset-2"
      >
        Show all {totalCount ?? items.length} amenities
      </button>
    </section>
  )
})

export default Amenities
