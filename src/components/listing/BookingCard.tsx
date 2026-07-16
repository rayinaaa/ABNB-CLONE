import { useState, memo, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, ChevronDown, ChevronUp, Star } from 'lucide-react'

interface BookingCardProps {
  pricePerNight: number
  rating: number
  reviewCount: number
  cleaningFee: number
  serviceFee: number
  onReserve?: (bookingDetails: {
    checkIn: string
    checkOut: string
    nights: number
    guests: string
    basePrice: number
    cleaningFee: number
    serviceFee: number
    totalPrice: number
  }) => void
}

export default memo(function BookingCard({
  pricePerNight,
  rating,
  reviewCount,
  cleaningFee,
  serviceFee,
  onReserve,
}: BookingCardProps) {
  // 1. DATES INTERACTIVE STATES
  // Default check-in: today
  const todayStr = new Date().toISOString().split('T')[0]
  // Default checkout: 5 days from now
  const checkoutDefault = new Date()
  checkoutDefault.setDate(checkoutDefault.getDate() + 5)
  const checkoutStr = checkoutDefault.toISOString().split('T')[0]

  const [checkInDate, setCheckInDate] = useState<string>(todayStr)
  const [checkOutDate, setCheckOutDate] = useState<string>(checkoutStr)
  
  // Derived state: calculate nights directly during render
  let nights = 5
  if (checkInDate && checkOutDate) {
    const d1 = new Date(checkInDate)
    const d2 = new Date(checkOutDate)
    const timeDiff = d2.getTime() - d1.getTime()
    const calculatedNights = Math.ceil(timeDiff / (1000 * 3600 * 24))
    nights = calculatedNights > 0 ? calculatedNights : 1
  }

  const handleCheckInChange = (val: string) => {
    setCheckInDate(val)
    const d1 = new Date(val)
    const d2 = new Date(checkOutDate)
    if (d2 <= d1) {
      const nextDay = new Date(d1)
      nextDay.setDate(nextDay.getDate() + 1)
      setCheckOutDate(nextDay.toISOString().split('T')[0])
    }
  }

  const handleCheckOutChange = (val: string) => {
    setCheckOutDate(val)
    const d1 = new Date(checkInDate)
    const d2 = new Date(val)
    if (d1 >= d2) {
      const prevDay = new Date(d2)
      prevDay.setDate(prevDay.getDate() - 1)
      const todayVal = new Date(todayStr)
      if (prevDay.getTime() >= todayVal.getTime()) {
        setCheckInDate(prevDay.toISOString().split('T')[0])
      } else {
        setCheckInDate(todayStr)
      }
    }
  }

  // 2. GUESTS INTERACTIVE STATES
  const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false)
  const [adults, setAdults] = useState<number>(1)
  const [childrenCount, setChildrenCount] = useState<number>(0)
  const [infants, setInfants] = useState<number>(0)
  const [pets, setPets] = useState<number>(0)

  const totalGuests = adults + childrenCount
  const guestSummaryString = `${totalGuests} guest${totalGuests > 1 ? 's' : ''}${
    infants > 0 ? `, ${infants} infant${infants > 1 ? 's' : ''}` : ''
  }${pets > 0 ? `, ${pets} pet${pets > 1 ? 's' : ''}` : ''}`

  // 3. CALCULATION DETAILS
  const baseTotal = pricePerNight * nights
  const calculatedServiceFee = Math.round(baseTotal * 0.12) || serviceFee
  const grandTotal = baseTotal + cleaningFee + calculatedServiceFee

  // 4. CLICK OUTSIDE & ESCAPE HANDLERS
  const guestWidgetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isGuestDropdownOpen) return

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (guestWidgetRef.current && !guestWidgetRef.current.contains(e.target as Node)) {
        setIsGuestDropdownOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsGuestDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isGuestDropdownOpen])

  // 5. RESERVE SUBMISSION
  const handleReserveClick = () => {
    if (onReserve) {
      onReserve({
        checkIn: checkInDate,
        checkOut: checkOutDate,
        nights,
        guests: guestSummaryString,
        basePrice: baseTotal,
        cleaningFee,
        serviceFee: calculatedServiceFee,
        totalPrice: grandTotal,
      })
    }
  }

  return (
    <aside
      className="w-full card-airbnb text-neutral-900 relative rounded-airbnb-card"
      aria-label="Booking widget"
    >
      {/* Pricing Header Row */}
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <span className="text-title-h2 font-semibold text-neutral-900 tracking-tight">${pricePerNight}</span>
          <span className="text-neutral-500 text-sm font-normal"> night</span>
        </div>
        <div className="text-sm text-neutral-900 font-medium">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-neutral-900" /> {rating.toFixed(2)}
            <span className="text-neutral-500 font-normal">·</span>
            <a
              href="#reviews"
              className="underline font-semibold hover:text-black transition-colors duration-150 text-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900"
            >
              {reviewCount} reviews
            </a>
          </span>
        </div>
      </div>

      {/* Date & Guest Input Grid Pill */}
      <div className="input-interactive-grid mb-4 relative z-10">
        {/* Check-in input box */}
        <div className="input-interactive-cell focus-within:z-20">
          <label className="text-[9px] font-bold uppercase text-neutral-900 tracking-wider mb-1 cursor-pointer block">
            Check-in
          </label>
          <input
            type="date"
            value={checkInDate}
            min={todayStr}
            onChange={(e) => handleCheckInChange(e.target.value)}
            className="w-full bg-transparent text-sm text-neutral-900 outline-none font-normal cursor-pointer"
          />
        </div>

        {/* Check-out input box */}
        <div className="input-interactive-cell focus-within:z-20">
          <label className="text-[9px] font-bold uppercase text-neutral-900 tracking-wider mb-1 cursor-pointer block">
            Checkout
          </label>
          <input
            type="date"
            value={checkOutDate}
            min={checkInDate || todayStr}
            onChange={(e) => handleCheckOutChange(e.target.value)}
            className="w-full bg-transparent text-sm text-neutral-900 outline-none font-normal cursor-pointer"
          />
        </div>

        {/* Guest selector dropdown wrapper (outside-click anchor) */}
        <div ref={guestWidgetRef} className="col-span-2 relative">
          <button
            type="button"
            onClick={() => setIsGuestDropdownOpen(!isGuestDropdownOpen)}
            className="w-full input-interactive-cell text-left cursor-pointer hover:bg-neutral-50 focus-visible:outline-none"
            aria-expanded={isGuestDropdownOpen}
            aria-controls="booking-card-guest-dropdown"
          >
            <span className="text-[9px] font-bold uppercase text-neutral-900 tracking-wider mb-1 block">
              Guests
            </span>
            <div className="flex items-center justify-between text-sm text-neutral-900 font-normal">
              <span className="truncate">{guestSummaryString}</span>
              {isGuestDropdownOpen ? (
                <ChevronUp className="h-4 w-4 text-neutral-800 shrink-0" />
              ) : (
                <ChevronDown className="h-4 w-4 text-neutral-800 shrink-0" />
              )}
            </div>
          </button>

          {/* Interactive Guest Dropdown Popover */}
          <AnimatePresence>
            {isGuestDropdownOpen && (
              <motion.div
                id="booking-card-guest-dropdown"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute left-0 right-0 top-full mt-2 rounded-xl border border-neutral-200 bg-white p-5 shadow-airbnb-modal z-30 motion-reduce:transition-none"
              >
                <div className="space-y-4">
                  {/* Adults Counter */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Adults</h4>
                      <p className="text-xs text-neutral-500">Age 13 or above</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={adults <= 1}
                        onClick={() => setAdults(adults - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Decrease adults count"
                      >
                        <Minus className="h-4 w-4 text-neutral-600" />
                      </button>
                      <span className="w-4 text-center text-sm font-medium text-neutral-900">
                        {adults}
                      </span>
                      <button
                        type="button"
                        disabled={totalGuests >= 16}
                        onClick={() => setAdults(adults + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Increase adults count"
                      >
                        <Plus className="h-4 w-4 text-neutral-600" />
                      </button>
                    </div>
                  </div>

                  {/* Children Counter */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Children</h4>
                      <p className="text-xs text-neutral-500">Ages 2–12</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={childrenCount <= 0}
                        onClick={() => setChildrenCount(childrenCount - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Decrease children count"
                      >
                        <Minus className="h-4 w-4 text-neutral-600" />
                      </button>
                      <span className="w-4 text-center text-sm font-medium text-neutral-900">
                        {childrenCount}
                      </span>
                      <button
                        type="button"
                        disabled={totalGuests >= 16}
                        onClick={() => setChildrenCount(childrenCount + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Increase children count"
                      >
                        <Plus className="h-4 w-4 text-neutral-600" />
                      </button>
                    </div>
                  </div>

                  {/* Infants Counter */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Infants</h4>
                      <p className="text-xs text-neutral-500">Under 2</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={infants <= 0}
                        onClick={() => setInfants(infants - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Decrease infants count"
                      >
                        <Minus className="h-4 w-4 text-neutral-600" />
                      </button>
                      <span className="w-4 text-center text-sm font-medium text-neutral-900">
                        {infants}
                      </span>
                      <button
                        type="button"
                        disabled={infants >= 5}
                        onClick={() => setInfants(infants + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Increase infants count"
                      >
                        <Plus className="h-4 w-4 text-neutral-600" />
                      </button>
                    </div>
                  </div>

                  {/* Pets Counter */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Pets</h4>
                      <p className="text-xs text-neutral-500">Bringing a service animal?</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={pets <= 0}
                        onClick={() => setPets(pets - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Decrease pets count"
                      >
                        <Minus className="h-4 w-4 text-neutral-600" />
                      </button>
                      <span className="w-4 text-center text-sm font-medium text-neutral-900">
                        {pets}
                      </span>
                      <button
                        type="button"
                        disabled={pets >= 5}
                        onClick={() => setPets(pets + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer"
                        aria-label="Increase pets count"
                      >
                        <Plus className="h-4 w-4 text-neutral-600" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsGuestDropdownOpen(false)}
                    className="text-sm font-semibold text-neutral-900 underline hover:text-black focus-visible:outline-none cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Primary Booking CTA (Airbnb Red Gradient button) */}
      <button
        type="button"
        onClick={handleReserveClick}
        className="w-full btn-primary-airbnb relative z-0 cursor-pointer"
      >
        Reserve
      </button>

      {/* Charge Warning */}
      <p className="mt-3 text-center text-xs text-neutral-700 font-normal">
        You won't be charged yet
      </p>

      {/* Price itemizations */}
      <div className="mt-6 space-y-3.5 text-sm text-neutral-700 font-normal">
        <div className="flex justify-between items-center">
          <span className="underline hover:text-black transition-colors duration-150 cursor-pointer">
            ${pricePerNight} x {nights} night{nights > 1 ? 's' : ''}
          </span>
          <span>${baseTotal}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="underline hover:text-black transition-colors duration-150 cursor-pointer">
            Cleaning fee
          </span>
          <span>${cleaningFee}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="underline hover:text-black transition-colors duration-150 cursor-pointer">
            Airbnb service fee
          </span>
          <span>${calculatedServiceFee}</span>
        </div>

        <hr className="border-neutral-200 my-5" />

        {/* Grand Total Row */}
        <div className="flex justify-between items-center text-base font-semibold text-neutral-900">
          <span>Total before taxes</span>
          <span>${grandTotal}</span>
        </div>
      </div>
    </aside>
  )
})
