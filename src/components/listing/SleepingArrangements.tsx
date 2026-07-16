import { memo } from 'react'
import { Bed } from 'lucide-react'
import { galleryData } from '@/data/gallery'
import LazyImage from '@/components/ui/LazyImage'

interface SleepingArrangement {
  roomName: string
  beds: string
  icon: string
}

interface SleepingArrangementsProps {
  arrangements: SleepingArrangement[]
}

const SleepingArrangements = memo(function SleepingArrangements({
  arrangements,
}: SleepingArrangementsProps) {
  // Query all Bedroom images from galleryData to display in the card slides
  const bedroomImages = galleryData.filter((img) => img.category === 'Bedroom')

  return (
    <section aria-labelledby="sleeping-arrangements-title">
      <h2
        id="sleeping-arrangements-title"
        className="text-title-h2 font-semibold text-neutral-900 mb-6 tracking-tight"
      >
        Where you'll sleep
      </h2>

      {/* Grid structure containing bedroom cards */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {arrangements.map((item, index) => {
          // Select corresponding bedroom image thumbnail or fallback
          const imgUrl = bedroomImages[index]?.thumbnail || ''

          return (
            <div
              key={index}
              className="group w-[200px] flex-shrink-0 border border-neutral-200 rounded-airbnb-card bg-white overflow-hidden hover:border-neutral-900 transition-colors duration-150"
            >
              {imgUrl ? (
                <div className="w-full aspect-[3/2] relative shrink-0 bg-neutral-100">
                  <LazyImage
                    src={imgUrl}
                    alt={item.roomName}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                /* Fallback Bed icon */
                <div className="p-4 pb-0 text-neutral-900 shrink-0">
                  <Bed className="h-6 w-6 stroke-[1.5]" />
                </div>
              )}
              <div className="p-4 flex flex-col gap-1">
                <h3 className="text-title-h3 font-semibold text-neutral-900">
                  {item.roomName}
                </h3>
                <p className="text-detail-sm text-neutral-800 font-normal">
                  {item.beds}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
})

export default SleepingArrangements
