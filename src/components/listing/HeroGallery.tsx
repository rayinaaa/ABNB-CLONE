import { memo } from 'react'
import { Grid } from 'lucide-react'
import LazyImage from '@/components/ui/LazyImage'

interface HeroImage {
  url: string
  alt: string
}

interface HeroGalleryProps {
  images: HeroImage[]
  onShowAllPhotos: (initialIndex?: number) => void
}

const HeroGallery = memo(function HeroGallery({ images, onShowAllPhotos }: HeroGalleryProps) {
  // Pad images list to at least 5 slots if missing
  const displayImages = [
    ...images,
    ...Array(5).fill({ url: '', alt: '' })
  ].slice(0, 5)

  return (
    <section className="relative" aria-label="Photo gallery">
      {/* 
        5-Image Grid mosaic container
        Using 'group/gallery' to coordinate depth-of-field opacity transitions.
        Background color set to black (#000000) so dimming images look slightly shaded.
      */}
      <div className="group/gallery grid h-[280px] sm:h-[380px] md:h-[450px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-airbnb-card bg-black">
        {/* Large Primary Image on the Left */}
        <button
          type="button"
          onClick={() => onShowAllPhotos(0)}
          className="col-span-2 row-span-2 w-full h-full relative overflow-hidden group cursor-pointer text-left focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 focus-visible:outline-offset-2"
          aria-label="View main photo of the property"
        >
          {displayImages[0]?.url ? (
            <LazyImage
              src={displayImages[0].url}
              alt={displayImages[0].alt || "Main listing villa exterior"}
              loading="eager" // Eager load for above-the-fold LCP optimization
              className="transition-all duration-300 ease-in-out group-hover/gallery:opacity-75 group-hover:!opacity-100 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-neutral-500 font-medium bg-neutral-100">
              Primary Image Placeholder
            </div>
          )}
        </button>

        {/* 4 Smaller Secondary Images on the Right */}
        {displayImages.slice(1, 5).map((imgObj, index) => {
          const photoIndex = index + 1
          return (
            <button
              key={index}
              type="button"
              onClick={() => onShowAllPhotos(photoIndex)}
              className="col-span-1 row-span-1 w-full h-full relative overflow-hidden group cursor-pointer text-left focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 focus-visible:outline-offset-2"
              aria-label={`View property photo ${photoIndex + 1}`}
            >
              {imgObj?.url ? (
                <LazyImage
                  src={imgObj.url}
                  alt={imgObj.alt || `Property listing photo ${photoIndex + 1}`}
                  loading="lazy" // Lazy load secondary images for optimization
                  className="transition-all duration-300 ease-in-out group-hover/gallery:opacity-75 group-hover:!opacity-100 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-neutral-500 text-xs font-medium bg-neutral-100">
                  Photo {photoIndex + 1}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Show All Photos CTA */}
      <button
        type="button"
        onClick={() => onShowAllPhotos()}
        className="absolute bottom-6 right-6 flex items-center gap-2 rounded-airbnb-button border border-neutral-900 bg-white py-1.5 px-4 text-sm font-semibold text-neutral-900 shadow-sm hover:bg-neutral-50 active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 focus-visible:outline-offset-2 motion-reduce:transition-none"
      >
        <Grid className="h-4 w-4" />
        Show all photos
      </button>
    </section>
  )
})

export default HeroGallery

