export interface GalleryImage {
  id: string;
  title: string;
  category: 'Exterior' | 'Bedroom' | 'Living room' | 'Kitchen & Dining' | 'Bathroom' | 'Pool' | 'Gym';
  thumbnail: string;
  fullImage: string;
  altText: string;
  width: number;
  height: number;
}

export const galleryData: GalleryImage[] = [
  {
    id: "img-1",
    title: "Villa Exterior",
    category: "Exterior",
    thumbnail: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Luxury villa exterior with pool and garden",
    width: 1200,
    height: 800,
  },
  {
    id: "img-2",
    title: "Master Bedroom",
    category: "Bedroom",
    thumbnail: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Spacious master bedroom with king-size bed",
    width: 1200,
    height: 800,
  },
  {
    id: "img-9",
    title: "Second Bedroom",
    category: "Bedroom",
    thumbnail: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Cozy second bedroom with two separate single beds",
    width: 1200,
    height: 800,
  },
  {
    id: "img-3",
    title: "Living Room",
    category: "Living room",
    thumbnail: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Elegant living room with designer sofa and garden view",
    width: 1200,
    height: 800,
  },
  {
    id: "img-4",
    title: "Modern Kitchen",
    category: "Kitchen & Dining",
    thumbnail: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Contemporary kitchen with island and appliances",
    width: 1200,
    height: 800,
  },
  {
    id: "img-5",
    title: "Luxury Bathroom",
    category: "Bathroom",
    thumbnail: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Modern bathroom with marble fixtures",
    width: 1200,
    height: 800,
  },
  {
    id: "img-6",
    title: "Infinity Pool",
    category: "Pool",
    thumbnail: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Infinity pool overlooking ocean",
    width: 1200,
    height: 800,
  },
  {
    id: "img-7",
    title: "Private Gym",
    category: "Gym",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Private gym with equipment",
    width: 1200,
    height: 800,
  },

  {
    id: "img-10",
    title: "Third Bedroom",
    category: "Bedroom",
    thumbnail: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Charming third bedroom with queen-size bed",
    width: 1200,
    height: 800,
  },
  {
    id: "img-11",
    title: "Fourth Bedroom",
    category: "Bedroom",
    thumbnail: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Luxurious fourth bedroom suite with king-size bed",
    width: 1200,
    height: 800,
  },

  {
    id: "img-13",
    title: "Private Spa Bath",
    category: "Bathroom",
    thumbnail: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Tranquil master bathroom soaking tub with clean rolled towels",
    width: 1200,
    height: 800,
  },
  {
    id: "img-14",
    title: "Designer Bathtub Lounge",
    category: "Bathroom",
    thumbnail: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=600&h=400&q=80",
    fullImage: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&h=800&q=80",
    altText: "Premium freestanding designer bathtub lounge integrated into the suite",
    width: 1200,
    height: 800,
  },
];
