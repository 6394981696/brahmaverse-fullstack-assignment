
import { useEffect, useState } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import NumericKeypad from '../components/NumericKeypad'

export default function OtpScreen({
  phone,
  otp,
  setOtp,
  onBack,
  onVerify,
}) {
  const [timer, setTimer] = useState(30)

  useEffect(() => {
    if (timer <= 0) return undefined

    const interval = setInterval(() => {
      setTimer((prev) => Math.max(0, prev - 1))
    }, 1000)

    return () => clearInterval(interval)
  }, [timer])

  const handleDigit = (digit) => {
    if (otp.length < 6) {
      setOtp((prev) => prev + digit)
    }
  }

  const handleBackspace = () => {
    setOtp((prev) => prev.slice(0, -1))
  }

  const handleResend = () => {
    setOtp('')
    setTimer(30)
  }

  const handleBack = () => {
    setOtp('')
    onBack()
  }

  const digits = Array.from(
    { length: 6 },
    (_, index) => otp[index] || ''
  )

  return (
    <div className="flex flex-col h-full bg-white">

      <div className="px-6 pt-5 flex-1">

        <button
          type="button"
          onClick={handleBack}
          className="text-[#D96B27] mb-7"
          aria-label="Go back"
        >
          <ArrowLeft size={23} />
        </button>

        <h1 className="text-2xl font-bold text-gray-900">
          Enter Verification Code
        </h1>

        <p className="text-sm text-gray-500 mt-2 leading-6">
          We have sent a 6-digit verification code to your mobile number.
        </p>

        <p className="text-sm font-bold text-gray-800 mt-2">
          +91 {phone}
        </p>

        <div className="mt-9 grid grid-cols-6 gap-2">
          {digits.map((digit, index) => (
            <div
              key={index}
              className={`h-12 rounded-xl border flex items-center justify-center text-xl font-bold ${
                otp.length === index
                  ? 'border-[#D96B27] bg-[#FFF7F1]'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              {digit}
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Didn't receive the code?
          </p>

          <button
            type="button"
            onClick={handleResend}
            disabled={timer > 0}
            className={`text-xs font-semibold flex items-center gap-1 ${
              timer > 0 ? 'text-gray-400' : 'text-[#D96B27]'
            }`}
          >
            <RefreshCw size={12} />

            {timer > 0
              ? `Resend in 00:${String(timer).padStart(2, '0')}`
              : 'Resend OTP'}
          </button>
        </div>

        <button
          type="button"
          onClick={onVerify}
          disabled={otp.length !== 6}
          className="mt-10 w-full py-4 rounded-xl bg-[#D96B27] hover:bg-[#C85A17] disabled:opacity-40 text-white font-bold text-sm transition"
        >
          Verify & Continue
        </button>

      </div>

      <div className="pb-5 pt-3">
        <NumericKeypad
          onDigit={handleDigit}
          onBackspace={handleBackspace}
        />
      </div>

    </div>
  )
}
