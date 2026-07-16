import { useState } from 'react'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  loading?: 'lazy' | 'eager'
}

import { galleryData } from '@/data/gallery'

export default function LazyImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(src)

  // Fallback to first gallery image if loading fails
  const handleError = () => {
    const fallback = galleryData[0]?.fullImage || src
    if (currentSrc !== fallback) {
      setCurrentSrc(fallback)
    } else {
      // Absolute fallback placeholder to avoid infinite reload loop
      setCurrentSrc('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f5f5f5"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%23999999">Image Unavailable</text></svg>')
    }
  }


  // Generate a tiny low-res Unsplash placeholder URL (e.g. 20px width, 10% quality)
  const getPlaceholderUrl = (url: string) => {
    if (url.includes('images.unsplash.com')) {
      return url
        .replace(/w=\d+/, 'w=20')
        .replace(/h=\d+/, 'h=15')
        .replace(/q=\d+/, 'q=10')
    }
    return url
  }

  const placeholderSrc = getPlaceholderUrl(src)

  return (
    <div className={`relative overflow-hidden w-full h-full bg-neutral-100 ${wrapperClassName}`}>
      {/* Blurred Low-res Image Placeholder */}
      {!isLoaded && (
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover filter blur-md scale-105 select-none pointer-events-none"
        />
      )}

      {/* High-resolution Main Image */}
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-300 ease-in-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  )
}
