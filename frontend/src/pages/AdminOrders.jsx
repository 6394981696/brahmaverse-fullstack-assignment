
import { useEffect, useState } from 'react'
import { ArrowLeft, RefreshCw, ShoppingBag } from 'lucide-react'

const API_URL = 'http://localhost:5000/api/orders'

const STATUSES = [
  'Pending',
  'Confirmed',
  'Preparing',
  'Delivered',
  'Cancelled',
]

export default function AdminOrders({ onBack }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadOrders = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load orders')
      }

      setOrders(data.orders || [])
      setError('')
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchInitialOrders = async () => {
      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not load orders')
        }

        setOrders(data.orders || [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchInitialOrders()

    return () => controller.abort()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      setOrders((previous) =>
        previous.map((order) =>
          order._id === id ? data.order : order
        )
      )
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="h-full bg-[#F8F8F8] flex flex-col overflow-hidden">
      <div className="bg-[#D96B27] text-white px-4 py-5">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm"
          >
            <ArrowLeft size={19} />
            Back
          </button>

          <button
            onClick={loadOrders}
            className="p-2 rounded-lg bg-white/20"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        <h2 className="text-xl font-extrabold mt-5">
          Orders Dashboard
        </h2>

        <p className="text-xs text-white/80 mt-1">
          Manage customer orders
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4">
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <p className="text-xs text-gray-500">Total Orders</p>
          <h3 className="text-2xl font-extrabold mt-1">
            {orders.length}
          </h3>
        </div>

        <div className="bg-white rounded-xl p-3 shadow-sm">
          <p className="text-xs text-gray-500">Pending Orders</p>
          <h3 className="text-2xl font-extrabold text-orange-500 mt-1">
            {orders.filter((order) => order.status === 'Pending').length}
          </h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <ShoppingBag size={18} className="text-[#D96B27]" />
          <h3 className="font-bold text-sm">All Orders</h3>
        </div>

        {loading && (
          <p className="text-center text-sm text-gray-500 py-8">
            Loading orders...
          </p>
        )}

        {error && (
          <div className="text-center text-sm text-red-500 py-5">
            {error}
            <button
              onClick={loadOrders}
              className="block mx-auto mt-2 underline"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <p className="text-center text-sm text-gray-500 py-8">
            No orders found.
          </p>
        )}

        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex justify-between gap-2">
                <div>
                  <p className="text-xs text-gray-400">
                    #{order._id.slice(-8)}
                  </p>

                  <h4 className="font-bold text-sm mt-1">
                    {order.customerName || 'Customer'}
                  </h4>
                </div>

                <p className="font-extrabold text-[#D96B27]">
                  ₹{Number(order.total).toFixed(2)}
                </p>
              </div>

              <p className="text-xs text-gray-600 mt-3">
                Address: {order.address}
              </p>

              <p className="text-xs text-gray-600 mt-1">
                Payment: {order.payment === 'cash' ? 'Cash on Delivery' : 'Online'}
              </p>

              <div className="border-t border-gray-100 mt-3 pt-3">
                <p className="text-xs font-bold mb-2">Items</p>

                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between text-xs py-1"
                  >
                    <span className="text-gray-600">
                      {item.title} × {item.quantity}
                    </span>

                    <span className="font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3">
                <label className="text-xs font-bold block mb-2">
                  Order Status
                </label>

                <select
                  value={order.status}
                  onChange={(event) =>
                    updateStatus(order._id, event.target.value)
                  }
                  className="w-full border border-gray-200 rounded-lg p-2 text-xs outline-none focus:border-[#D96B27]"
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
