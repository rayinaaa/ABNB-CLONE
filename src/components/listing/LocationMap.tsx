import { memo } from 'react'
import { MapPin, Plus, Minus, ChevronRight } from 'lucide-react'

interface LocationMapProps {
  location: string
  description: string
}

const LocationMap = memo(function LocationMap({ location, description }: LocationMapProps) {
  return (
    <section id="location" aria-labelledby="location-title">
      {/* Heading */}
      <h2
        id="location-title"
        className="text-title-h2 font-semibold text-neutral-900 mb-6 tracking-tight"
      >
        Location
      </h2>

      {/* Map container using design token card */}
      <div className="border border-neutral-200 rounded-airbnb-card mb-6 overflow-hidden relative h-[480px] w-full">
        {/* Mock Map Background Grid and Details */}
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:20px_20px]" />

        {/* Mock Map Details simulating roads/rivers */}
        <div className="absolute top-1/4 left-0 right-0 h-6 bg-neutral-200 -rotate-6" />
        <div className="absolute top-1/2 left-1/4 h-12 w-6 bg-blue-100 rounded-full blur-sm opacity-50" />
        <div className="absolute bottom-1/3 right-1/4 h-48 w-4 bg-neutral-200 rotate-12" />

        {/* Floating Marker representing listing location */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 border border-brand/20 animate-[pulse_2s_infinite]">
            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-brand text-white shadow-sm">
              <MapPin className="h-5 w-5 fill-current" />
            </div>
          </div>
        </div>

        {/* Mock Navigation controls */}
        <div className="absolute bottom-6 right-6 flex flex-col bg-white rounded-lg shadow-sm border border-neutral-200 overflow-hidden divide-y divide-neutral-200 z-10">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center hover:bg-neutral-50 cursor-pointer"
            aria-label="Zoom in"
          >
            <Plus className="h-4 w-4 text-neutral-800" />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center hover:bg-neutral-50 cursor-pointer"
            aria-label="Zoom out"
          >
            <Minus className="h-4 w-4 text-neutral-800" />
          </button>
        </div>

        {/* Attribution Map label */}
        <div className="absolute bottom-2 left-2 bg-white/80 px-2 py-0.5 text-[10px] text-neutral-500 rounded">
          Leaflet | © Mapbox | © OpenStreetMap
        </div>
      </div>

      {/* Location description and action */}
      <div className="space-y-3">
        <h3 className="text-title-h3 font-semibold text-neutral-900 mb-1">
          {location}
        </h3>
        <p className="text-body-md text-neutral-800 leading-relaxed max-w-[700px] font-normal">
          {description}
        </p>
        <button
          type="button"
          className="mt-4 flex items-center gap-1 underline font-semibold text-neutral-900 hover:text-black transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-950 focus-visible:outline-offset-2"
        >
          <span>Show more</span>
          <ChevronRight className="h-4.5 w-4.5 stroke-[3]" />
        </button>
      </div>
    </section>
  )
})

export default LocationMap
