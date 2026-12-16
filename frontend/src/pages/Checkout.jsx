
import { useState } from 'react'
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Banknote,
  ShoppingBag,
} from 'lucide-react'

const API_URL = 'http://localhost:5000/api/orders'

export default function Checkout({ cartItems, onBack, onPlaceOrder }) {
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('cash')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handlePlaceOrder = async () => {
    if (!address.trim() || cartItems.length === 0) return

    setLoading(true)
    setError('')

    try {
      const orderData = {
        address: address.trim(),
        payment,
        total,
        items: cartItems.map((item) => ({
          productId: String(item.id),
          title: item.title,
          img: item.img,
          price: Number(item.price),
          quantity: Number(item.quantity),
          portion: item.portion,
        })),
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Order could not be placed')
      }

      onPlaceOrder(data.order)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-full bg-[#FAFAFA] flex flex-col px-4 pt-4 pb-4 overflow-y-auto">
      <div className="flex items-center gap-3 mb-5">
        <button type="button" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>

        <h2 className="text-lg font-extrabold text-gray-900">
          Checkout
        </h2>
      </div>

      <div className="bg-white rounded-xl p-4 border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <MapPin size={18} className="text-[#D96B27]" />
          <h3 className="text-sm font-bold">Delivery Address</h3>
        </div>

        <textarea
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          placeholder="Enter your complete delivery address"
          rows={3}
          className="w-full border border-gray-200 rounded-lg p-3 text-xs outline-none focus:border-[#D96B27] resize-none"
        />
      </div>

      <div className="bg-white rounded-xl p-4 border border-gray-100 mt-4">
        <h3 className="text-sm font-bold mb-3">
          Payment Method
        </h3>

        <button
          type="button"
          onClick={() => setPayment('cash')}
          className={`w-full flex items-center justify-between p-3 rounded-lg border mb-2 ${
            payment === 'cash'
              ? 'border-[#D96B27] bg-[#FFF7F2]'
              : 'border-gray-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Banknote size={18} className="text-[#D96B27]" />
            <span className="text-xs font-semibold">Cash on Delivery</span>
          </div>

          <span className="text-xs text-[#D96B27]">
            {payment === 'cash' ? 'Selected' : 'Select'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setPayment('online')}
          className={`w-full flex items-center justify-between p-3 rounded-lg border ${
            payment === 'online'
              ? 'border-[#D96B27] bg-[#FFF7F2]'
              : 'border-gray-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-[#D96B27]" />
            <span className="text-xs font-semibold">Online Payment</span>
          </div>

          <span className="text-xs text-[#D96B27]">
            {payment === 'online' ? 'Selected' : 'Select'}
          </span>
        </button>
      </div>

      <div className="bg-white rounded-xl p-4 border border-gray-100 mt-4">
        <div className="flex items-center gap-2 mb-3">
          <ShoppingBag size={17} className="text-[#D96B27]" />
          <h3 className="text-sm font-bold">Order Summary</h3>
        </div>

        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between py-2">
            <div>
              <p className="text-xs font-semibold text-gray-800">
                {item.title}
              </p>

              <p className="text-[10px] text-gray-400">
                {item.quantity} × ₹{item.price.toFixed(2)}
              </p>
            </div>

            <p className="text-xs font-bold">
              ₹{(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}

        <div className="border-t border-gray-100 pt-3 mt-2 flex justify-between">
          <span className="text-sm font-bold">Total Amount</span>

          <span className="text-sm font-extrabold text-[#D96B27]">
            ₹{total.toFixed(2)}
          </span>
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-3 text-center">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handlePlaceOrder}
        disabled={loading || !address.trim() || cartItems.length === 0}
        className="w-full mt-5 py-3.5 rounded-xl bg-[#D96B27] text-white font-bold text-sm disabled:opacity-40"
      >
        {loading ? 'Placing Order...' : `Place Order · ₹${total.toFixed(2)}`}
      </button>
    </div>
  )
}
