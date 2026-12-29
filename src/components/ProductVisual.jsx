import {
  Apple,
  Carrot,
  Cherry,
  Croissant,
  CupSoda,
  Egg,
  Fish,
  LayoutGrid,
  Milk,
  ShoppingBasket,
  Sprout,
  Truck,
  Wheat,
  Package,
} from 'lucide-react'

const icons = {
  Apple,
  Carrot,
  Cherry,
  Croissant,
  CupSoda,
  Egg,
  Fish,
  LayoutGrid,
  Milk,
  ShoppingBasket,
  Sprout,
  Truck,
  Wheat,
}

export default function ProductVisual({ icon = 'Package', tint = 'from-brand-100 to-emerald-50', className = '' }) {
  const Icon = icons[icon] || Package
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${tint} ${className}`}>
      <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40" />
      <span className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-white/30" />
      <Icon className="relative z-10 h-16 w-16 text-brand-800/70 drop-shadow-sm" strokeWidth={1.4} />
    </div>
  )
}
