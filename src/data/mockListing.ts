export interface MockListingData {
  title: string
  rating: number
  reviewCount: number
  location: string
  locationDescription: string
  isSuperhost: boolean
  images: string[]
  pricePerNight: number
  cleaningFee: number
  serviceFee: number
  category: string
  guestsCount: number
  bedroomsCount: number
  bedsCount: number
  bathroomsCount: number
  description: string
  shortSummary: string
  host: {
    name: string
    avatarUrl?: string
    superhost: boolean
    joinedDate: string
    reviewsCount: number
    rating: number
    responseTime: string
    responseRate: string
    about: string
  }
  amenities: {
    name: string
    available: boolean
    iconPlaceholder: string
  }[]
  sleepingArrangements: {
    roomName: string
    beds: string
    icon: string
  }[]
  reviews: {
    authorName: string
    avatarUrl?: string
    date: string
    comment: string
  }[]
  thingsToKnow: {
    houseRules: string[]
    safety: string[]
    cancellationPolicy: string[]
  }
}

export const mockListing: MockListingData = {
  title: "Ultra-Luxury Modern Villa with Pool & Bathtub",
  rating: 4.96,
  reviewCount: 184,
  location: "Candolim, Goa, India",
  locationDescription: "The villa is nestled in the peaceful coastal hills of Candolim. Guests enjoy the complete privacy of lush tropical gardens while remaining a short scenic drive from Candolim's historic forts, beach clubs, and organic food spots.",
  isSuperhost: true,
  images: [
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&h=800&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&h=400&q=80",
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&h=400&q=80",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&h=400&q=80",
    "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&h=400&q=80"
  ],
  pricePerNight: 650,
  cleaningFee: 150,
  serviceFee: 90,
  category: "Villa",
  guestsCount: 8,
  bedroomsCount: 4,
  bedsCount: 5,
  bathroomsCount: 4.5,
  shortSummary: "8 guests · 4 bedrooms · 5 beds · 4.5 bathrooms · Private Pool · Luxury Bathtub",
  description: `Welcome to our architectural masterpiece in Candolim, North Goa. This ultra-luxury modern villa is designed for discerning travelers seeking unmatched privacy and five-star comforts. Surrounded by lush tropical gardens, it features a private swimming pool, a master suite with a luxury freestanding bathtub, and an expansive outdoor lounge perfect for sunset cocktails.

  Featuring floor-to-ceiling glass walls, a fully equipped modern chef's kitchen, and high-speed enterprise WiFi, this property offers a seamless blend of indoor-outdoor resort living. Awake to tropical bird song, brew a fresh espresso, and spend your afternoons relaxing in the pool.

  Only a short drive from the pristine sands of Candolim Beach, giving you immediate access to world-class beach clubs, fine dining, and local shopping.`,
  host: {
    name: "Sophia & Marcus",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
    superhost: true,
    joinedDate: "October 2018",
    reviewsCount: 1420,
    rating: 4.97,
    responseTime: "within an hour",
    responseRate: "100%",
    about: "We are passionate hospitality designers dedicated to creating unique luxury spaces. We built our modern coastal villa as a personal sanctuary and are thrilled to share this special corner of Goa with guests from around the world. We look forward to hosting you!",
  },
  amenities: [
    { name: "Garden view", available: true, iconPlaceholder: "🌳" },
    { name: "Wifi - 500 Mbps", available: true, iconPlaceholder: "📶" },
    { name: "Luxury freestanding bathtub", available: true, iconPlaceholder: "🛀" },
    { name: "Dedicated workspace", available: true, iconPlaceholder: "💻" },
    { name: "Free parking on premises", available: true, iconPlaceholder: "🚗" },
    { name: "Air conditioning", available: true, iconPlaceholder: "❄️" },
    { name: "Kitchen", available: true, iconPlaceholder: "🍳" },
    { name: "Pets allowed", available: true, iconPlaceholder: "🐾" },
    { name: "HDTV with Netflix", available: true, iconPlaceholder: "📺" },
    { name: "Security cameras on property", available: false, iconPlaceholder: "📷" },
  ],
  sleepingArrangements: [
    { roomName: "Bedroom 1", beds: "1 king bed", icon: "🛏️" },
    { roomName: "Bedroom 2", beds: "2 single beds", icon: "🛏️🛏️" },
    { roomName: "Bedroom 3", beds: "1 queen bed", icon: "🛏️" },
    { roomName: "Bedroom 4", beds: "1 king bed", icon: "🛏️" },
  ],
  reviews: [
    {
      authorName: "Sarah Johnston",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80",
      date: "June 2026",
      comment: "This place was absolutely magical! The views were spectacular, and the villa was spotlessly clean. Sophia and Marcus were excellent hosts. Will definitely return!",
    },
    {
      authorName: "David Miller",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80",
      date: "May 2026",
      comment: "An incredible experience. Waking up to the sunrise over the gardens and pool from the comfort of the master bedroom was unforgettable. 10/10 recommendation.",
    },
    {
      authorName: "Elena Rostova",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80",
      date: "April 2026",
      comment: "Beautiful modern villa design. Very quiet and peaceful, yet very close to all of the beach clubs and local shops in Candolim. The designer freestanding bathtub in the master suite was a nice touch.",
    },
    {
      authorName: "Marcus Brody",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80",
      date: "March 2026",
      comment: "The perfect luxury location. The villa structure feels very solid and high quality, with all the modern comforts you'd expect in a five-star resort.",
    },
    {
      authorName: "Priya Nair",
      avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&h=80&q=80",
      date: "February 2026",
      comment: "Sophia and Marcus have created a true paradise here. The private pool is larger than most villa pools in Goa, and the garden is incredibly well-maintained. Highly recommend the chef service they suggested!",
    },
    {
      authorName: "John Harris",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80",
      date: "January 2026",
      comment: "A wonderful family getaway. We stayed here with our children and parents, and the layout gave everyone plenty of space and privacy. The high-speed WiFi was perfect for some remote work.",
    },
    {
      authorName: "Chloe Dubois",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80",
      date: "December 2025",
      comment: "Stunning architecture! Every corner of this villa is photogenic. The gorgeous freestanding bathtub with garden views was the highlight of our evenings. Extremely clean and professional service.",
    },
    {
      authorName: "Rohan Mehta",
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80",
      date: "November 2025",
      comment: "Outstanding hospitality. The host welcomed us personally and gave us excellent recommendations for local restaurants and secluded beach spots. The kitchen is fully equipped with premium appliances.",
    },
    {
      authorName: "Emily Watson",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80",
      date: "October 2025",
      comment: "We spent a week here and wished it could have been longer. The location in Candolim is peaceful yet convenient. Having secure parking for our rental car was a big plus.",
    },
    {
      authorName: "Carlos Silva",
      avatarUrl: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&w=80&h=80&q=80",
      date: "September 2025",
      comment: "The air conditioning was excellent and very quiet, which is a must in the Goa heat. The bedrooms are massive and the beds are exceptionally comfortable.",
    },
    {
      authorName: "Aisha Khan",
      avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=80&h=80&q=80",
      date: "August 2025",
      comment: "Everything about this stay was flawless. The security on the property made us feel very safe, and the daily cleaning service kept the place pristine. We will definitely book again!",
    },
    {
      authorName: "Tom van Dijk",
      avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&h=80&q=80",
      date: "July 2025",
      comment: "A top-tier luxury stay. From the welcome drinks to the check-out, the host's team was attentive and helpful. The lounge areas are perfect for relaxing during the hot afternoons.",
    },
    {
      authorName: "Yuki Tanaka",
      avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=80&h=80&q=80",
      date: "June 2025",
      comment: "This villa exceeded all our expectations. It is even more beautiful in person than in the photos. The local area has great organic cafes and boutique stores just a short drive away.",
    },
  ],
  thingsToKnow: {
    houseRules: [
      "Check-in: 3:00 PM - 8:00 PM",
      "Checkout: 11:00 AM",
      "8 guests maximum",
      "No smoking",
      "No parties or events",
    ],
    safety: [
      "Smoke alarm installed",
      "Carbon monoxide alarm installed",
      "Security cameras on premises",
    ],
    cancellationPolicy: [
      "Free cancellation for 48 hours.",
      "Review the Host's full cancellation policy which applies even if you cancel for illness or government disruptions.",
    ],
  },
}
