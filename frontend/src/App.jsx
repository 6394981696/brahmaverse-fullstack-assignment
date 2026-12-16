
import { useState } from 'react'
import BottomNav from './components/BottomNav'
import SignUpScreen from './pages/SignUpScreen'
import OtpScreen from './pages/OtpScreen'
import HomeScreen from './pages/HomeScreen'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import AdminOrders from './pages/AdminOrders'

export default function App() {
  const [step, setStep] = useState('signup')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [order, setOrder] = useState(null)

  const handleGetOtp = () => {
    if (phone.length !== 10) return
    setOtp('')
    setStep('otp')
  }

  const handleVerifyOtp = () => {
    if (otp.length !== 6) return
    setStep('home')
  }

  const handleSelectProduct = (product) => {
    setSelectedProduct(product)
    setStep('detail')
  }

  const handleAddToCart = (item) => {
    setCartItems((previous) => [
      ...previous,
      { ...item, id: Date.now() },
    ])
    setStep('cart')
  }

  const handleUpdateQty = (id, change) => {
    setCartItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    )
  }

  const handleRemove = (id) => {
    setCartItems((previous) =>
      previous.filter((item) => item.id !== id)
    )
  }

  const handlePlaceOrder = (orderDetails) => {
    setOrder(orderDetails)
    setCartItems([])
    setStep('success')
  }

  const handleBackToSignup = () => {
    setOtp('')
    setStep('signup')
  }

  const handleBackToHome = () => {
    setStep('home')
  }

  const handleNavigation = (nextStep) => {
    if (nextStep === 'home') setStep('home')
    if (nextStep === 'detail' && selectedProduct) setStep('detail')
    if (nextStep === 'cart') setStep('cart')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-4 px-2">
      <div className="relative w-full max-w-97.5 h-175 bg-white rounded-[36px] shadow-2xl border-[6px] border-gray-900 overflow-hidden flex flex-col">

        {step !== 'admin' && (
          <button
            type="button"
            onClick={() => setStep('admin')}
            className="absolute top-3 right-3 z-50 rounded-full bg-gray-900 text-white text-xs px-3 py-2 shadow-lg"
          >
            Admin
          </button>
        )}

        <div className="flex-1 min-h-0 overflow-hidden">
          {step === 'signup' && (
            <SignUpScreen
              phone={phone}
              setPhone={setPhone}
              onNext={handleGetOtp}
            />
          )}

          {step === 'otp' && (
            <OtpScreen
              phone={phone}
              otp={otp}
              setOtp={setOtp}
              onBack={handleBackToSignup}
              onVerify={handleVerifyOtp}
            />
          )}

          {step === 'home' && (
            <HomeScreen onSelectProduct={handleSelectProduct} />
          )}

          {step === 'detail' && (
            <ProductDetail
              product={selectedProduct}
              onBack={handleBackToHome}
              onAddToCart={handleAddToCart}
            />
          )}

          {step === 'cart' && (
            <Cart
              cartItems={cartItems}
              onBack={handleBackToHome}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
              onCheckout={() => setStep('checkout')}
            />
          )}

          {step === 'checkout' && (
            <Checkout
              cartItems={cartItems}
              onBack={() => setStep('cart')}
              onPlaceOrder={handlePlaceOrder}
            />
          )}

          {step === 'success' && (
            <div className="h-full flex flex-col items-center justify-center px-6 text-center bg-white">
              <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-4xl">
                ✓
              </div>

              <h2 className="text-xl font-extrabold mt-5">
                Order Placed!
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Your order has been placed successfully.
              </p>

              <p className="text-lg font-bold text-[#D96B27] mt-4">
                ₹{Number(order?.total || 0).toFixed(2)}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                Payment: {order?.payment === 'cash' ? 'Cash on Delivery' : 'Online Payment'}
              </p>

              <button
                type="button"
                onClick={() => setStep('home')}
                className="w-full mt-7 py-3 rounded-xl bg-[#D96B27] text-white font-bold text-sm"
              >
                Back to Home
              </button>
            </div>
          )}

          {step === 'admin' && (
            <AdminOrders onBack={() => setStep('signup')} />
          )}
        </div>

        {['home', 'detail', 'cart'].includes(step) && (
          <BottomNav
            activeStep={step}
            onChangeStep={handleNavigation}
          />
        )}
      </div>
    </div>
  )
}
