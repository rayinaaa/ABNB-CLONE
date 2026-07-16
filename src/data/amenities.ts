export interface Amenity {
  id: string
  name: string
  icon: string // Lucide icon reference name
  category:
    | 'Essentials'
    | 'Kitchen'
    | 'Bathroom'
    | 'Bedroom'
    | 'Entertainment'
    | 'Internet'
    | 'Heating and Cooling'
    | 'Safety'
    | 'Parking'
    | 'Outdoor'
    | 'Accessibility'
    | 'Services'
  available: boolean
}

export const amenitiesData: Amenity[] = [
  // Essentials
  { id: 'ess-1', name: 'Towels, bed sheets, soap and toilet paper', icon: 'Sparkles', category: 'Essentials', available: true },
  { id: 'ess-2', name: 'Hangers', icon: 'FoldUp', category: 'Essentials', available: true },
  { id: 'ess-3', name: 'Bed linen', icon: 'BedDouble', category: 'Essentials', available: true },
  // Kitchen
  { id: 'kit-1', name: 'Kitchen', icon: 'Utensils', category: 'Kitchen', available: true },
  { id: 'kit-2', name: 'Refrigerator', icon: 'Tv', category: 'Kitchen', available: true },
  { id: 'kit-3', name: 'Microwave', icon: 'Waves', category: 'Kitchen', available: true },
  { id: 'kit-4', name: 'Dishwasher', icon: 'WashingMachine', category: 'Kitchen', available: false },
  // Bathroom
  { id: 'bath-1', name: 'Hair dryer', icon: 'Wind', category: 'Bathroom', available: true },
  { id: 'bath-2', name: 'Shampoo', icon: 'Droplet', category: 'Bathroom', available: true },
  { id: 'bath-3', name: 'Hot water', icon: 'Flame', category: 'Bathroom', available: true },
  // Bedroom
  { id: 'bed-1', name: 'Extra pillows and blankets', icon: 'Bed', category: 'Bedroom', available: true },
  { id: 'bed-2', name: 'Iron', icon: 'Zap', category: 'Bedroom', available: true },
  // Entertainment
  { id: 'ent-1', name: 'TV', icon: 'Tv', category: 'Entertainment', available: true },
  { id: 'ent-2', name: 'Books and reading material', icon: 'BookOpen', category: 'Entertainment', available: true },
  // Internet
  { id: 'net-1', name: 'Wifi', icon: 'Wifi', category: 'Internet', available: true },
  { id: 'net-2', name: 'Dedicated workspace', icon: 'Briefcase', category: 'Internet', available: true },
  // Heating and Cooling
  { id: 'hvac-1', name: 'Ceiling fans', icon: 'Wind', category: 'Heating and Cooling', available: true },
  { id: 'hvac-2', name: 'Heating', icon: 'FlameKindling', category: 'Heating and Cooling', available: true },
  { id: 'hvac-3', name: 'Air conditioning', icon: 'Wind', category: 'Heating and Cooling', available: true },
  // Safety
  { id: 'saf-1', name: 'Smoke alarm', icon: 'BellRing', category: 'Safety', available: true },
  { id: 'saf-2', name: 'Carbon monoxide alarm', icon: 'ShieldAlert', category: 'Safety', available: true },
  { id: 'saf-3', name: 'First aid kit', icon: 'Heart', category: 'Safety', available: true },
  { id: 'saf-4', name: 'Fire extinguisher', icon: 'Flame', category: 'Safety', available: true },
  // Parking
  { id: 'park-1', name: 'Free parking on premises', icon: 'Car', category: 'Parking', available: true },
  { id: 'park-2', name: 'EV charger', icon: 'BatteryCharging', category: 'Parking', available: false },
  // Outdoor
  { id: 'out-1', name: 'Patio or balcony', icon: 'Sun', category: 'Outdoor', available: true },
  { id: 'out-2', name: 'Backyard', icon: 'Trees', category: 'Outdoor', available: true },
  { id: 'out-3', name: 'BBQ grill', icon: 'Flame', category: 'Outdoor', available: true },
  { id: 'out-4', name: 'Private swimming pool', icon: 'Waves', category: 'Outdoor', available: true },
  { id: 'out-5', name: 'Luxury freestanding bathtub', icon: 'Bath', category: 'Outdoor', available: true },
  { id: 'out-6', name: 'Outdoor lounge', icon: 'Palmtree', category: 'Outdoor', available: true },
  // Accessibility
  { id: 'acc-1', name: 'Step-free guest entrance', icon: 'Accessibility', category: 'Accessibility', available: true },
  { id: 'acc-2', name: 'Wide doorways', icon: 'DoorOpen', category: 'Accessibility', available: true },
  // Services
  { id: 'srv-1', name: 'Self check-in', icon: 'Key', category: 'Services', available: true },
  { id: 'srv-2', name: 'Luggage dropoff allowed', icon: 'Luggage', category: 'Services', available: true },
]
