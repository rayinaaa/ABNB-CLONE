import { memo, useEffect, useRef, useState, useCallback, useMemo } from 'react'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Share, Heart } from 'lucide-react'
import LazyImage from '@/components/ui/LazyImage'
import { galleryData } from '@/data/gallery'

interface PhotoTourProps {
  isOpen: boolean
  onClose: () => void
  images: string[]
  initialIndex?: number
  onPhotoClick?: (index: number) => void
}

interface PhotoCategory {
  id: string
  name: string
  photos: string[]
}

export default memo(function PhotoTour({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
  onPhotoClick,
}: PhotoTourProps) {
  // 1. ORGANIZE IMAGES BY CATEGORY
  const categories: PhotoCategory[] = useMemo(() => [
    {
      id: 'all',
      name: 'All photos',
      photos: images,
    },
    {
      id: 'living',
      name: 'Living room',
      photos: galleryData.filter(img => img.category === 'Living room').map(img => img.fullImage),
    },
    {
      id: 'bedroom',
      name: 'Bedroom',
      photos: galleryData.filter(img => img.category === 'Bedroom').map(img => img.fullImage),
    },
    {
      id: 'kitchen',
      name: 'Kitchen & Dining',
      photos: galleryData.filter(img => img.category === 'Kitchen & Dining').map(img => img.fullImage),
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      photos: galleryData.filter(img => img.category === 'Bathroom').map(img => img.fullImage),
    },
    {
      id: 'exterior',
      name: 'Exterior',
      photos: galleryData.filter(img => img.category === 'Exterior').map(img => img.fullImage),
    },
    {
      id: 'pool',
      name: 'Pool',
      photos: galleryData.filter(img => img.category === 'Pool').map(img => img.fullImage),
    },
    {
      id: 'gym',
      name: 'Gym',
      photos: galleryData.filter(img => img.category === 'Gym').map(img => img.fullImage),
    },
  ], [images]);

  const [activeCategory, setActiveCategory] = useState<string>('all')
  const rightColumnRef = useRef<HTMLDivElement>(null)
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})
  const containerRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  // 2. SCROLL LOCK WITH NO-LAYOUT-SHIFT PADDING CORRECTION
  useEffect(() => {
    if (isOpen) {
      // Calculate scrollbar width to prevent background layout shifting
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      
      const originalOverflow = document.body.style.overflow
      const originalPaddingRight = document.body.style.paddingRight

      document.body.style.overflow = 'hidden'
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`
      }

      return () => {
        document.body.style.overflow = originalOverflow
        document.body.style.paddingRight = originalPaddingRight
      }
    }
  }, [isOpen])

  // Focus restoration trigger element (WCAG compliance)
  const triggerElementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      triggerElementRef.current = document.activeElement as HTMLElement
      setTimeout(() => {
        closeBtnRef.current?.focus()
      }, 50)
      return () => {
        triggerElementRef.current?.focus()
      }
    }
  }, [isOpen])

  // 3. ESCAPE KEY TO CLOSE
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  // 4. FOCUS TRAPPING FOR ACCESSIBILITY (WAI-ARIA compliance)
  const handleTabFocus = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return

    const focusable = containerRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    if (!focusable) return

    const first = focusable[0] as HTMLElement
    const last = focusable[focusable.length - 1] as HTMLElement

    if (e.shiftKey) {
      if (document.activeElement === first) {
        last.focus()
        e.preventDefault()
      }
    } else {
      if (document.activeElement === last) {
        first.focus()
        e.preventDefault()
      }
    }
  }

  // 5. SCROLL TO CATEGORY MODULE
  const handleCategoryClick = useCallback((categoryId: string) => {
    setActiveCategory(categoryId)
    const targetElement = categoryRefs.current[categoryId]
    if (targetElement && rightColumnRef.current) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [rightColumnRef, categoryRefs]);
  

  // 6. INITIAL SCROLL SYNC
  useEffect(() => {
    if (isOpen && initialIndex > 0 && rightColumnRef.current) {
      // Find the image element and scroll it into view immediately
      const timer = setTimeout(() => {
        const targetPhoto = document.getElementById(`tour-photo-${initialIndex}`)
        if (targetPhoto) {
          targetPhoto.scrollIntoView({ block: 'center' })
        }
      }, 100) // Small timeout for modal layout to draw
      return () => clearTimeout(timer)
    }
  }, [isOpen, initialIndex])

  // 7. ACTIVE CATEGORY SCROLL SYNC (INTERSECTION OBSERVER)
  useEffect(() => {
    if (!isOpen || !rightColumnRef.current) return

    const observerOptions = {
      root: rightColumnRef.current,
      rootMargin: '-20px 0px -80% 0px',
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const catId = entry.target.getAttribute('data-category-id')
          if (catId) {
            setActiveCategory(catId)
          }
        }
      });
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    categories.slice(1).forEach((cat) => {
      const el = categoryRefs.current[cat.id]
      if (el) {
        observer.observe(el)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [isOpen, categories])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          onKeyDown={handleTabFocus}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-white text-neutral-900"
          role="dialog"
          aria-modal="true"
          aria-label="Photo tour overlay"
        >
          {/* TOP ACTIONS ROW */}
          <div className="flex h-20 w-full items-center justify-between px-6 md:px-10 shrink-0 bg-white border-b border-neutral-100">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
              aria-label="Close photo tour"
            >
              <ChevronLeft className="h-6 w-6 text-neutral-800" />
            </button>

            <h2 className="absolute left-1/2 -translate-x-1/2 text-base font-medium text-neutral-900">Photos</h2>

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

          {/* MAIN PHOTO TOUR GRID SPLIT */}
          <div className="flex-1 flex overflow-hidden min-h-0 container-airbnb w-full">
            {/* Left Sidebar Category Links (Hidden on small viewports) */}
            <nav
              className="hidden md:block w-[240px] shrink-0 py-10 pr-6 overflow-y-auto space-y-2 border-r border-neutral-100"
              aria-label="Photo Categories"
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-neutral-900 ${
                    activeCategory === cat.id
                      ? 'bg-neutral-100 font-semibold text-neutral-900'
                      : 'hover:bg-neutral-50 text-neutral-700 font-normal'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </nav>

            {/* Right Feed - Scrollable stack of photos grouped by categories */}
            <div
              ref={rightColumnRef}
              className="flex-1 overflow-y-auto px-4 md:px-12 py-10 space-y-12 select-none"
            >
              {categories.slice(1).map((cat) => (
                <div
                  key={cat.id}
                  ref={(el) => {
                    categoryRefs.current[cat.id] = el
                  }}
                  data-category-id={cat.id}
                  className="space-y-6 scroll-mt-6"
                >
                  {/* Category Title Header */}
                  <h3 className="text-xl font-semibold text-neutral-900 border-b border-neutral-100 pb-2">
                    {cat.name}
                  </h3>

                  {/* Masonry or grid list images */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cat.photos.map((photoUrl, idx) => {
                      const absoluteImageIndex = images.indexOf(photoUrl)
                      return (
                        <button
                          key={idx}
                          type="button"
                          id={`tour-photo-${absoluteImageIndex}`}
                          onClick={() => onPhotoClick?.(absoluteImageIndex)}
                          className="relative aspect-[3/2] w-full rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200 text-left cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
                          aria-label={`View photo ${absoluteImageIndex + 1} fullscreen`}
                        >
                          <LazyImage
                            src={photoUrl}
                            alt={`${cat.name} photo view ${idx + 1}`}
                            loading="lazy"
                            className="transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
});
