
import NumericKeypad from '../components/NumericKeypad'

export default function SignUpScreen({ phone, setPhone, onNext }) {
  const handleDigit = (digit) => {
    if (phone.length < 10) {
      setPhone((prev) => prev + digit)
    }
  }

  const handleBackspace = () => {
    setPhone((prev) => prev.slice(0, -1))
  }

  const isValidPhone = phone.length === 10

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 pt-5 shrink-0">
        <h1 className="text-2xl font-bold text-gray-900">
          Sign Up to Fastor
        </h1>

        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          Let us know your mobile number and we will send you an OTP for
          verification.
        </p>

        <div className="mt-5 flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
          <span className="text-sm font-semibold text-gray-800">+91</span>
          <span className="mx-3 text-[#D96B27] font-light">|</span>

          <span className="text-sm tracking-wider text-gray-800 font-medium">
            {phone || (
              <span className="text-gray-400">Enter mobile number</span>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={!isValidPhone}
          className="mt-5 w-full py-3 rounded-xl bg-[#D96B27] hover:bg-[#C85A17] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm transition"
        >
          Get OTP
        </button>

        <p className="text-[10px] text-center text-gray-400 mt-2 leading-tight">
          By clicking, I accept the{' '}
          <span className="text-gray-700 font-medium underline">
            Terms &amp; Conditions
          </span>{' '}
          and{' '}
          <span className="text-gray-700 font-medium underline">
            Privacy Policy
          </span>
        </p>
      </div>

      <div className="mt-auto pt-4 shrink-0">
        <NumericKeypad
          onDigit={handleDigit}
          onBackspace={handleBackspace}
        />
      </div>
    </div>
  )
}
