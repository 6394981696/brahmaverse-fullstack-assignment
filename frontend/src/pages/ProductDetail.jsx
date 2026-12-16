
import { useState } from 'react'
import { ArrowLeft, Minus, Plus } from 'lucide-react'

const PORTIONS = [
  { id: 'personal', label: 'Personal (4 Sides)', extra: 0 },
  { id: 'medium', label: 'Medium (8 Sides)', extra: 3 },
  { id: 'family', label: 'Family (10 Sides)', extra: 6 },
  { id: 'jumbo', label: 'Jumbo (12 Sides)', extra: 10 },
]

export default function ProductDetail({ product, onBack, onAddToCart }) {
  const [qty, setQty] = useState(1)
  const [selectedPortion, setSelectedPortion] = useState('personal')

  const basePrice = Number(product?.price ?? 14)

  const currentPortion = PORTIONS.find(
    (portion) => portion.id === selectedPortion
  )

  const itemPrice = basePrice + currentPortion.extra
  const totalPrice = itemPrice * qty

  const handleAddToCart = () => {
    onAddToCart({
      title: product?.title || 'Food Item',
      img: product?.img || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
      price: itemPrice,
      quantity: qty,
      portion: currentPortion.label,
    })
  }

  return (
    <div className="h-full bg-white flex flex-col px-5 pt-3 pb-5 overflow-y-auto">
      <div className="flex-1">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-xs text-gray-600 mb-3"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="w-full h-48 rounded-2xl overflow-hidden">
          <img
            src={
              product?.img ||
              'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80'
            }
            alt={product?.title || 'Food item'}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400">Price per item</p>
            <h2 className="text-lg font-extrabold text-[#D96B27]">
              ₹{itemPrice.toFixed(2)}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              className="w-7 h-7 rounded-full bg-[#D96B27] text-white flex items-center justify-center"
            >
              <Minus size={14} />
            </button>

            <span className="text-sm font-bold w-4 text-center">
              {qty}
            </span>

            <button
              type="button"
              onClick={() => setQty((value) => value + 1)}
              className="w-7 h-7 rounded-full bg-[#D96B27] text-white flex items-center justify-center"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <h3 className="mt-3 text-sm font-bold text-gray-900">
          {product?.title || 'Lorem ipsum dolor sit amet'}
        </h3>

        <p className="mt-2 text-[11px] text-gray-500 leading-relaxed">
          {product?.description ||
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}
        </p>

        <div className="mt-5">
          <h3 className="text-xs font-bold text-gray-900 mb-3">
            Select Portion
          </h3>

          <div className="space-y-3">
            {PORTIONS.map((portion) => {
              const selected = selectedPortion === portion.id

              return (
                <button
                  key={portion.id}
                  type="button"
                  onClick={() => setSelectedPortion(portion.id)}
                  className="w-full flex items-center justify-between text-[10px]"
                >
                  <span className="text-gray-700">
                    {portion.label}
                  </span>

                  <div className="flex-1 border-b border-dotted border-gray-300 mx-2" />

                  <span className="text-gray-500">
                    +₹{portion.extra.toFixed(2)}
                  </span>

                  <span
                    className={`ml-2 w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                      selected ? 'border-[#D96B27]' : 'border-gray-300'
                    }`}
                  >
                    {selected && (
                      <span className="w-2 h-2 rounded-full bg-[#D96B27]" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 shrink-0">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500">
            Total Amount ({qty} item{qty > 1 ? 's' : ''})
          </span>

          <span className="text-base font-extrabold text-gray-900">
            ₹{totalPrice.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full py-3.5 rounded-xl bg-[#D96B27] hover:bg-[#C85A17] text-white font-semibold text-sm transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
