import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { amenitiesData } from '@/data/amenities'
import AmenityIcon from '@/components/ui/AmenityIcon'

interface AmenitiesModalProps {
  isOpen: boolean
  onClose: () => void
  mappedAmenities: {
    name: string
    available: boolean
    icon: string
    category: string
  }[]
}

export default function AmenitiesModal({
  isOpen,
  onClose,
  mappedAmenities,
}: AmenitiesModalProps) {
  // Focus restoration trigger element (WCAG compliance)
  const triggerElementRef = useRef<HTMLElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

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

  // 1. SCROLL LOCK WITH NO-LAYOUT-SHIFT PADDING CORRECTION
  useEffect(() => {
    if (isOpen) {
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

  // 2. ESCAPE KEY TO CLOSE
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

  // 3. FOCUS TRAPPING FOR ACCESSIBILITY (WAI-ARIA compliance)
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

  // 4. GROUP AMENITIES BY CATEGORY
  const categoriesList = Array.from(new Set(amenitiesData.map((item) => item.category)))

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
          aria-label="All amenities modal"
        >
          {/* HEADER ROW */}
          <div className="flex h-20 w-full items-center justify-between px-6 md:px-10 shrink-0 bg-white border-b border-neutral-100">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
              aria-label="Close amenities modal"
            >
              <X className="h-6 w-6 text-neutral-800" />
            </button>
            <h2 className="text-base font-semibold text-neutral-800 absolute left-1/2 -translate-x-1/2">
              Amenities
            </h2>
            <div className="w-10 h-10" /> {/* Balancer */}
          </div>

          {/* SCROLLABLE FEED SECTION */}
          <div className="flex-1 overflow-y-auto px-6 md:px-24 py-10 space-y-10 max-w-[800px] mx-auto w-full">
            <h1 className="text-2xl font-semibold leading-[30px] text-neutral-900 tracking-tight mb-4">
              What this place offers
            </h1>

            {categoriesList.map((category) => {
              const categoryItems = mappedAmenities.filter(
                (item) => item.category === category
              )
              if (categoryItems.length === 0) return null

              return (
                <div key={category} className="border-b border-neutral-200 pb-8 last:border-0 last:pb-0">
                  {/* Category Title Heading */}
                  <h3 className="text-base font-semibold text-neutral-900 mb-5">
                    {category}
                  </h3>

                  {/* Amenities List for this category */}
                  <div className="space-y-4">
                    {categoryItems.map((item, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-4 text-base font-normal py-1.5 ${
                          item.available ? 'text-neutral-900' : 'text-neutral-400 line-through'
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
                </div>
              )
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
