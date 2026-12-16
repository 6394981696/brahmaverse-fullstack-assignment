
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react'

export default function Cart({
  cartItems = [],
  onBack,
  onUpdateQty,
  onRemove,
  onCheckout,
}) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="h-full bg-white flex flex-col px-5 pt-5 pb-4">
      <div className="flex items-center gap-3 mb-5">
        <button type="button" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>

        <h2 className="text-lg font-bold">My Cart</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {cartItems.length === 0 ? (
          <div className="text-center mt-20">
            <p className="text-gray-500 text-sm">
              Your cart is empty
            </p>

            <p className="text-gray-400 text-xs mt-2">
              Add some delicious food!
            </p>
          </div>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 border border-gray-100 rounded-xl p-3"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-20 h-20 rounded-lg object-cover"
              />

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-[10px] text-gray-500 mt-1">
                  {item.portion}
                </p>

                <p className="text-sm font-bold text-[#D96B27] mt-1">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                  >
                    <Minus size={15} />
                  </button>

                  <span className="text-xs font-bold">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, 1)}
                  >
                    <Plus size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="ml-auto text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-gray-100 pt-4 mt-4">
        <div className="flex justify-between mb-3">
          <span className="text-sm text-gray-500">
            Total Amount
          </span>

          <span className="font-bold text-gray-900">
            ₹{total.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          onClick={onCheckout}
          disabled={cartItems.length === 0}
          className="w-full py-3 rounded-xl bg-[#D96B27] text-white font-bold text-sm disabled:opacity-40"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}
