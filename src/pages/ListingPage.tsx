import { useState, lazy, Suspense } from 'react'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'
import ListingHeader from '@/components/listing/ListingHeader'
import HeroGallery from '@/components/listing/HeroGallery'
import PropertyInfo from '@/components/listing/PropertyInfo'
import BookingCard from '@/components/listing/BookingCard'
import Amenities from '@/components/listing/Amenities'
import SleepingArrangements from '@/components/listing/SleepingArrangements'
import Reviews from '@/components/listing/Reviews'
import LocationMap from '@/components/listing/LocationMap'
import HostProfile from '@/components/listing/HostProfile'
import ThingsToKnow from '@/components/listing/ThingsToKnow'
import { mockListing } from '@/data/mockListing'
import { galleryData } from '@/data/gallery'
import { amenitiesData } from '@/data/amenities'
import type { BookingDetails } from '@/components/listing/BookingSuccessModal'


// Dynamic code splitting for overlay components to minimize initial JS bundle size
const PhotoTour = lazy(() => import('@/components/listing/PhotoTour'))
const Lightbox = lazy(() => import('@/components/listing/Lightbox'))
const AmenitiesModal = lazy(() => import('@/components/listing/AmenitiesModal'))
const BookingSuccessModal = lazy(() => import('@/components/listing/BookingSuccessModal'))

export default function ListingPage() {
  const [isPhotoTourOpen, setIsPhotoTourOpen] = useState(false)
  const [initialPhotoIndex, setInitialPhotoIndex] = useState(0)

  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const [isAmenitiesModalOpen, setIsAmenitiesModalOpen] = useState(false)

  // Booking success modal state
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null)

  // Map all image URLs from galleryData for PhotoTour / Lightbox
  const listingImages = galleryData.map((img) => img.fullImage)

  // Map image URLs and alt texts for HeroGallery
  const heroImages = galleryData.map((img) => ({
    url: img.fullImage,
    alt: img.altText,
  }))

  // Map amenities icons directly
  const mappedAmenities = amenitiesData.map((item) => {
    return {
      name: item.name,
      available: item.available,
      icon: item.icon,
      category: item.category,
    }
  })

  // Let the React 19 compiler handle memoization automatically to prevent compile-preserve failures
  const handleOpenGalleryOrLightbox = (index?: number) => {
    if (index !== undefined) {
      // Direct click on a hero image -> Open fullscreen Lightbox at this index
      setLightboxIndex(index)
      setIsLightboxOpen(true)
    } else {
      // Click on "Show all photos" -> Open categorized Photo Tour
      setInitialPhotoIndex(0)
      setIsPhotoTourOpen(true)
    }
  }

  const handleReserve = (details: BookingDetails) => {
    setBookingDetails(details)
    setIsSuccessModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Global Navigation Top Bar */}
      <Navbar />

      {/* 2. Main Page Layout Container */}
      <main className="container-airbnb mt-6">
        {/* Title and Ratings metadata links */}
        <ListingHeader
          title={mockListing.title}
          rating={mockListing.rating}
          reviewCount={mockListing.reviewCount}
          location={mockListing.location}
          isSuperhost={mockListing.isSuperhost}
        />

        {/* 5-Photo Mosaic Gallery */}
        <HeroGallery
          images={heroImages}
          onShowAllPhotos={handleOpenGalleryOrLightbox}
        />

        {/* Two-Column Split Content Layout */}
        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-20">
          
          {/* Left Column details (Host, highlights, description, sleep, and amenities) */}
          <div className="lg:col-span-2 space-y-0">
            <PropertyInfo
              host={mockListing.host}
              category={mockListing.category}
              guestsCount={mockListing.guestsCount}
              bedroomsCount={mockListing.bedroomsCount}
              bedsCount={mockListing.bedsCount}
              bathroomsCount={mockListing.bathroomsCount}
              description={mockListing.description}
              shortSummary={mockListing.shortSummary}
            />

            <hr className="divider-airbnb" />

            <SleepingArrangements arrangements={mockListing.sleepingArrangements} />

            <hr className="divider-airbnb" />

            <Amenities
              items={mappedAmenities.slice(0, 10)}
              totalCount={mappedAmenities.length}
              onShowAll={() => setIsAmenitiesModalOpen(true)}
            />
          </div>

          {/* Right Column Sticky Sidebar (Booking Card widget) */}
          <div className="lg:col-span-1">
            <div className="sticky-widget-container">
              <BookingCard
                pricePerNight={mockListing.pricePerNight}
                rating={mockListing.rating}
                reviewCount={mockListing.reviewCount}
                cleaningFee={mockListing.cleaningFee}
                serviceFee={mockListing.serviceFee}
                onReserve={handleReserve}
              />
            </div>
          </div>
        </div>

        <hr className="divider-airbnb" />

        {/* 3. Customer Reviews list board */}
        <Reviews
          rating={mockListing.rating}
          reviewCount={mockListing.reviewCount}
          comments={mockListing.reviews}
        />

        <hr className="divider-airbnb" />

        {/* 4. Geography and Map Coordinates block */}
        <LocationMap
          location={mockListing.location}
          description={mockListing.locationDescription}
        />

        <hr className="divider-airbnb" />

        {/* 5. Detailed Host Profile Credentials */}
        <HostProfile {...mockListing.host} />

        <hr className="divider-airbnb" />

        {/* 6. House Rules, Safety precautions, and Policies */}
        <ThingsToKnow {...mockListing.thingsToKnow} />

      </main>

      {/* 7. Global Footer Directory */}
      <Footer />

      {/* Lazy-loaded overlay components wrap in Suspense fallback */}
      <Suspense fallback={null}>
        {/* Full-screen interactive Photo Tour Overlay */}
        <PhotoTour
          isOpen={isPhotoTourOpen}
          onClose={() => setIsPhotoTourOpen(false)}
          images={listingImages}
          initialIndex={initialPhotoIndex}
          onPhotoClick={(index) => {
            setLightboxIndex(index)
            setIsLightboxOpen(true)
          }}
        />

        {/* Full-screen interactive Lightbox Slideshow */}
        <Lightbox
          key={lightboxIndex}
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          images={listingImages}
          initialIndex={lightboxIndex}
        />

        {/* Full-screen interactive Amenities Modal */}
        <AmenitiesModal
          isOpen={isAmenitiesModalOpen}
          onClose={() => setIsAmenitiesModalOpen(false)}
          mappedAmenities={mappedAmenities}
        />

        {/* Full-screen simulated Booking Success Confirmation Modal */}
        <BookingSuccessModal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          details={bookingDetails}
        />
      </Suspense>
    </div>
  )
}
