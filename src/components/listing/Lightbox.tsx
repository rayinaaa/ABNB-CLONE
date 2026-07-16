import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryData } from '@/data/gallery'

interface LightboxProps {
  isOpen: boolean
  onClose: () => void
  images: string[]
  initialIndex?: number
}

export default function Lightbox({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
}: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex)

  // Find active image details from galleryData
  const activeImage = galleryData.find((img) => img.fullImage === images[currentIndex])
  const currentCategory = activeImage?.category || 'Villa'
  const currentTitle = activeImage?.title || ''

  // 1. KEYBOARD NAVIGATION
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % images.length)
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
      } else if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, images.length, onClose])

  // Focus restoration trigger element (WCAG compliance)
  const triggerElementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      triggerElementRef.current = document.activeElement as HTMLElement
      return () => {
        triggerElementRef.current?.focus()
      }
    }
  }, [isOpen])

  // 2. FOCUS TRAPPING FOR ACCESSIBILITY (WAI-ARIA compliance)
  const containerRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const prevBtnRef = useRef<HTMLButtonElement>(null)
  const nextBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isOpen) {
      // Direct focus to the close button on mount
      setTimeout(() => {
        closeBtnRef.current?.focus()
      }, 50)
    }
  }, [isOpen])

  const handleTabFocus = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return

    const focusableElements = [
      closeBtnRef.current,
      prevBtnRef.current,
      nextBtnRef.current,
    ].filter(Boolean) as HTMLElement[]

    if (focusableElements.length === 0) return

    const firstEl = focusableElements[0]
    const lastEl = focusableElements[focusableElements.length - 1]

    if (e.shiftKey) {
      // Shift + Tab: Loop to last if at first
      if (document.activeElement === firstEl) {
        lastEl.focus()
        e.preventDefault()
      }
    } else {
      // Tab: Loop to first if at last
      if (document.activeElement === lastEl) {
        firstEl.focus()
        e.preventDefault()
      }
    }
  }

  // 3. IMAGE PRELOADING MECHANICS
  const nextIndex = (currentIndex + 1) % images.length
  const prevIndex = (currentIndex - 1 + images.length) % images.length

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          onKeyDown={handleTabFocus}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-between bg-black text-white select-none transition-opacity duration-300 motion-reduce:transition-none"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
        >
          {/* Hidden Image preloading tags (browser pre-cache) */}
          <img src={images[nextIndex]} className="hidden" aria-hidden="true" alt="" />
          <img src={images[prevIndex]} className="hidden" aria-hidden="true" alt="" />

          {/* HEADER OPTIONS */}
          <div className="flex w-full items-center justify-between px-6 md:px-10 h-20 shrink-0 bg-transparent">
            {/* Slide Index and Category details */}
            <div className="flex flex-col text-left">
              <span className="text-sm font-semibold text-neutral-100">
                {currentIndex + 1} / {images.length}
              </span>
              <span className="text-xs text-neutral-400 font-medium mt-0.5">
                {currentCategory}
              </span>
            </div>

            {/* Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* MAIN LIGHTBOX CENTER STAGE */}
          <div className="flex-1 flex w-full items-center justify-between px-4 md:px-8 relative min-h-0">
            
            {/* PREVIOUS SLIDE BUTTON */}
            <button
              ref={prevBtnRef}
              type="button"
              onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
              className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-neutral-900/40 hover:bg-neutral-900/80 hover:border-white transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white shrink-0"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>

            {/* SLIDE IMAGE CANVAS WITH SMOOTH CROSSFADE */}
            <div className="flex-1 flex items-center justify-center h-full max-w-[900px] mx-4 relative overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={currentIndex}
                  src={images[currentIndex]}
                  alt={`Gallery photo view ${currentIndex + 1}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="max-h-full max-w-full object-contain rounded-lg shadow-2xl motion-reduce:transition-none"
                />
              </AnimatePresence>
            </div>

            {/* NEXT SLIDE BUTTON */}
            <button
              ref={nextBtnRef}
              type="button"
              onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
              className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-neutral-900/40 hover:bg-neutral-900/80 hover:border-white transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white shrink-0"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* BOTTOM METADATA VIEW */}
          <div className="h-20 shrink-0 bg-transparent flex flex-col items-center justify-center space-y-1">
            <span className="text-sm text-neutral-200 font-medium">
              {currentTitle}
            </span>
            <span className="text-xs text-neutral-400 font-normal">
              Use Left/Right arrows to navigate
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
