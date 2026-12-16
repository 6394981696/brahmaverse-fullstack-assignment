
import { Home, ShoppingBag, ShoppingCart } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'detail', label: 'Dish', icon: ShoppingBag },
  { id: 'cart', label: 'Cart', icon: ShoppingCart },
]

export default function BottomNav({ activeStep, onChangeStep }) {
  const isVisible = ['home', 'detail', 'cart'].includes(activeStep)

  if (!isVisible) return null

  return (
    <nav className="bg-white border-t border-gray-100 px-3 py-2.5 flex items-center justify-around shrink-0">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const isActive = activeStep === item.id

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChangeStep(item.id)}
            className={`flex flex-col items-center justify-center gap-1 min-w-16 py-1.5 px-4 rounded-xl transition ${
              isActive
                ? 'text-[#D96B27] bg-[#FFF2E9]'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-semibold">
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
