
import { ArrowLeft } from 'lucide-react'

export default function Header({
  title,
  subtitle,
  onBack,
  showStatusBar = true,
}) {
  return (
    <header className="bg-white shrink-0">
      {showStatusBar && (
        <div className="h-9 px-6 flex items-center justify-between text-[11px] font-bold text-gray-900">
          <span>9:41</span>

        <div className="w-20 h-4.5 bg-black rounded-full" />

          <span className="flex items-center gap-1">
            <span>5G</span>
            <span>100%</span>
          </span>
        </div>
      )}

      {(onBack || title || subtitle) && (
        <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-[#D96B27] hover:opacity-80 transition p-1 -ml-1"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <div>
            {subtitle && (
              <p className="text-[11px] text-gray-400 leading-tight">
                {subtitle}
              </p>
            )}

            {title && (
              <h2 className="text-xs font-bold text-gray-900">
                {title}
              </h2>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
