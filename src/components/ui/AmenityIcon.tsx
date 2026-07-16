import {
  Sparkles,
  Shirt,
  BedDouble,
  Utensils,
  Tv,
  Waves,
  WashingMachine,
  Wind,
  Droplet,
  Flame,
  Bed,
  Zap,
  BookOpen,
  Wifi,
  Briefcase,
  FlameKindling,
  BellRing,
  ShieldAlert,
  Heart,
  Car,
  BatteryCharging,
  Sun,
  Trees,
  Accessibility,
  DoorOpen,
  Key,
  Luggage,
  Bath,
  Palmtree,
} from 'lucide-react'

interface AmenityIconProps {
  name: string
  className?: string
}

export default function AmenityIcon({ name, className = 'h-6 w-6' }: AmenityIconProps) {
  const iconProps = { className, strokeWidth: 1.5 }

  switch (name) {
    case 'Sparkles':
      return <Sparkles {...iconProps} />
    case 'FoldUp':
      return <Shirt {...iconProps} />
    case 'BedDouble':
      return <BedDouble {...iconProps} />
    case 'Utensils':
      return <Utensils {...iconProps} />
    case 'Tv':
      return <Tv {...iconProps} />
    case 'Waves':
      return <Waves {...iconProps} />
    case 'WashingMachine':
      return <WashingMachine {...iconProps} />
    case 'Wind':
      return <Wind {...iconProps} />
    case 'Droplet':
      return <Droplet {...iconProps} />
    case 'Flame':
      return <Flame {...iconProps} />
    case 'Bed':
      return <Bed {...iconProps} />
    case 'Zap':
      return <Zap {...iconProps} />
    case 'BookOpen':
      return <BookOpen {...iconProps} />
    case 'Wifi':
      return <Wifi {...iconProps} />
    case 'Briefcase':
      return <Briefcase {...iconProps} />
    case 'FlameKindling':
      return <FlameKindling {...iconProps} />
    case 'BellRing':
      return <BellRing {...iconProps} />
    case 'ShieldAlert':
      return <ShieldAlert {...iconProps} />
    case 'Heart':
      return <Heart {...iconProps} />
    case 'Car':
      return <Car {...iconProps} />
    case 'BatteryCharging':
      return <BatteryCharging {...iconProps} />
    case 'Sun':
      return <Sun {...iconProps} />
    case 'Trees':
      return <Trees {...iconProps} />
    case 'Accessibility':
      return <Accessibility {...iconProps} />
    case 'DoorOpen':
      return <DoorOpen {...iconProps} />
    case 'Key':
      return <Key {...iconProps} />
    case 'Luggage':
      return <Luggage {...iconProps} />
    case 'Bath':
      return <Bath {...iconProps} />
    case 'Palmtree':
      return <Palmtree {...iconProps} />
    default:
      return <Sparkles {...iconProps} />
  }
}

