import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Calendar, Users } from 'lucide-react'

export interface BookingDetails {
  checkIn: string
  checkOut: string
  nights: number
  guests: string
  basePrice: number
  cleaningFee: number
  serviceFee: number
  totalPrice: number
}

interface BookingSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  details: BookingDetails | null
}


export default function BookingSuccessModal({
  isOpen,
  onClose,
  details,
}: BookingSuccessModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  // 1. SCROLL LOCK
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = originalOverflow
      }
    }
  }, [isOpen])

  // 2. FOCUS RESTORATION & TRAP
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        closeBtnRef.current?.focus()
      }, 100)
    }
  }, [isOpen])

  const handleTabFocus = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return
    if (!modalRef.current) return

    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    if (focusableElements.length === 0) return

    const firstEl = focusableElements[0] as HTMLElement
    const lastEl = focusableElements[focusableElements.length - 1] as HTMLElement

    if (e.shiftKey) {
      if (document.activeElement === firstEl) {
        lastEl.focus()
        e.preventDefault()
      }
    } else {
      if (document.activeElement === lastEl) {
        firstEl.focus()
        e.preventDefault()
      }
    }
  }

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

  if (!isOpen || !details) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal content body */}
        <motion.div
          ref={modalRef}
          onKeyDown={handleTabFocus}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl text-neutral-900 z-10 border border-neutral-100"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-modal-title"
        >
          {/* Close button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full hover:bg-neutral-100 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
            aria-label="Close booking confirmation modal"
          >
            <X className="h-5 w-5 text-neutral-500" />
          </button>

          {/* Success Check Badge */}
          <div className="flex flex-col items-center text-center mt-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4 animate-[bounce_1s_ease-in-out]">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>
            <h2
              id="success-modal-title"
              className="text-title-h2 font-semibold text-neutral-900 tracking-tight"
            >
              Reservation Confirmed!
            </h2>
            <p className="text-neutral-500 text-sm mt-1 max-w-[280px]">
              Your luxury villa stay in Candolim, Goa has been successfully booked.
            </p>
          </div>

          <hr className="border-neutral-200 my-6" />

          {/* Details list */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider">
              Booking Details
            </h3>

            {/* Dates Row */}
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-neutral-500 mt-0.5 shrink-0" />
              <div>
                <span className="block text-xs text-neutral-500 font-medium">Dates</span>
                <span className="text-sm text-neutral-800 font-semibold">
                  {details.checkIn} to {details.checkOut} ({details.nights} night{details.nights > 1 ? 's' : ''})
                </span>
              </div>
            </div>

            {/* Guests Row */}
            <div className="flex items-start gap-3">
              <Users className="h-5 w-5 text-neutral-500 mt-0.5 shrink-0" />
              <div>
                <span className="block text-xs text-neutral-500 font-medium">Guests</span>
                <span className="text-sm text-neutral-800 font-semibold">
                  {details.guests}
                </span>
              </div>
            </div>

            {/* Price breakdown block */}
            <div className="rounded-xl bg-neutral-50 p-4 border border-neutral-150">
              <span className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                Price breakdown
              </span>
              <div className="space-y-2 text-xs text-neutral-700">
                <div className="flex justify-between">
                  <span>Accommodation base price</span>
                  <span>${details.basePrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cleaning fee</span>
                  <span>${details.cleaningFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service fee</span>
                  <span>${details.serviceFee}</span>
                </div>
                <hr className="border-neutral-200 my-2" />
                <div className="flex justify-between text-sm font-bold text-neutral-900">
                  <span>Total paid</span>
                  <span>${details.totalPrice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="mt-6 flex flex-col gap-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full btn-primary-airbnb py-3 text-sm font-semibold rounded-xl text-center select-none cursor-pointer"
            >
              Done
            </button>
            <p className="text-[10px] text-center text-neutral-400">
              A receipt and reservation itinerary has been emailed to you.
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
