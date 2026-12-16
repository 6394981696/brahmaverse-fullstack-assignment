
import { useState } from 'react'
import { MapPin, Phone, Wallet, ChevronDown, ShoppingBag } from 'lucide-react'

const BEST_SELLERS = [
  {
    id: 1,
    title: 'Burger',
    price: 14,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    title: 'Pizza',
    price: 16,
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    title: 'Shake',
    price: 14,
    img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 4,
    title: 'Dessert',
    price: 12,
    img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=300&q=80',
  },
]

const POPULAR_ITEMS = [
  {
    id: 5,
    title: 'Strawberry Shake',
    price: 20,
    items: '2 Items',
    date: '29 Nov, 01:20 pm',
    description: 'Fresh and creamy strawberry shake.',
    img: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 6,
    title: 'Chicken Burger',
    price: 20,
    items: '1 Item',
    date: '7 Oct, 12:00 pm',
    description: 'Delicious chicken burger with fresh vegetables.',
    img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80',
  },
]

export default function HomeScreen({ onSelectProduct }) {
  const [cancelledOrders, setCancelledOrders] = useState([])

  const openProduct = (product) => {
    onSelectProduct(product)
  }

  const cancelOrder = (id) => {
    setCancelledOrders((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    )
  }

  return (
    <div className="h-full overflow-y-auto bg-[#FAFAFA] px-4 pt-4 pb-5">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-gray-400 font-medium">
            Current Location
          </p>

          <button
            type="button"
            className="flex items-center gap-1 mt-1"
          >
            <MapPin size={14} className="text-[#D96B27]" />
            <span className="text-xs font-bold text-gray-800">
              Model Town, New Delhi
            </span>
            <ChevronDown size={13} className="text-gray-500" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Call"
            className="w-9 h-9 rounded-xl bg-[#FFF0E8] text-[#D96B27] flex items-center justify-center"
          >
            <Phone size={16} />
          </button>

          <button
            type="button"
            aria-label="Wallet"
            className="w-9 h-9 rounded-xl bg-[#E8F2FF] text-blue-500 flex items-center justify-center"
          >
            <Wallet size={16} />
          </button>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[10px] text-gray-400">
          Welcome back,
        </p>
        <h1 className="text-lg font-extrabold text-gray-900">
          Karan 👋
        </h1>
      </div>

      <section className="mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-gray-900">
            Best Seller
          </h2>
          <span className="text-[10px] font-semibold text-[#D96B27]">
            View All
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {BEST_SELLERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openProduct(item)}
              className="min-w-0 text-center"
            >
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full aspect-square rounded-xl object-cover"
                />

                <span className="absolute bottom-1 right-1 rounded-md bg-[#D96B27] text-white text-[8px] font-bold px-1.5 py-1">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              <p className="text-[10px] font-bold text-gray-700 mt-2 truncate">
                {item.title}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <button
          type="button"
          onClick={() =>
            openProduct({
              id: 7,
              title: 'Special Pizza',
              price: 14,
              description: 'Freshly baked pizza with delicious toppings.',
              img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
            })
          }
          className="w-full h-28 rounded-2xl overflow-hidden flex text-left bg-[#D96B27] shadow-sm"
        >
          <div className="w-[48%] p-3 flex flex-col justify-center text-white">
            <p className="text-[9px] font-medium">
              Special offer for you
            </p>

            <h2 className="text-2xl font-extrabold leading-tight mt-1">
              30% OFF
            </h2>

            <p className="text-[9px] mt-1">
              On selected dishes
            </p>

            <span className="text-[8px] mt-2 font-bold">
              ORDER NOW →
            </span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
            alt="Special Pizza"
            className="w-[52%] h-full object-cover"
          />
        </button>

        <div className="flex justify-center gap-1.5 mt-3">
          <span className="w-5 h-1 rounded-full bg-[#D96B27]" />
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="w-1 h-1 rounded-full bg-gray-300" />
        </div>
      </section>

      <section className="mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-gray-900">
            Popular Items
          </h2>

          <span className="text-[10px] font-semibold text-[#D96B27]">
            See All
          </span>
        </div>

        <div className="space-y-3">
          {POPULAR_ITEMS.map((item) => {
            const isCancelled = cancelledOrders.includes(item.id)

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-100 p-2.5 flex gap-3 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => openProduct(item)}
                  className="shrink-0"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                   className="w-19 h-20.5 rounded-lg object-cover"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => openProduct(item)}
                    className="text-left w-full"
                  >
                    <h3 className="text-xs font-bold text-gray-900 truncate">
                      {item.title}
                    </h3>
                  </button>

                  <p className="text-[9px] text-gray-400 mt-1">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-extrabold text-[#D96B27]">
                      ₹{item.price.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-gray-400">
                      {item.items}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => cancelOrder(item.id)}
                      disabled={isCancelled}
                      className="px-2 py-1 rounded-md bg-[#FFF0E8] text-[#D96B27] text-[9px] font-bold disabled:opacity-50"
                    >
                      {isCancelled ? 'Cancelled' : 'Cancel Order'}
                    </button>

                    <button
                      type="button"
                      onClick={() => openProduct(item)}
                      className="px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-[9px] font-bold"
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="mt-5 mb-2 flex items-center justify-center gap-2 text-gray-400">
        <ShoppingBag size={12} />
        <p className="text-[9px]">
          Fresh food, delivered with love
        </p>
      </div>

    </div>
  )
}
