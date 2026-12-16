
import { Delete } from 'lucide-react'

const KEYS = [
  { num: '1', sub: '' },
  { num: '2', sub: 'ABC' },
  { num: '3', sub: 'DEF' },
  { num: '4', sub: 'GHI' },
  { num: '5', sub: 'JKL' },
  { num: '6', sub: 'MNO' },
  { num: '7', sub: 'PQRS' },
  { num: '8', sub: 'TUV' },
  { num: '9', sub: 'WXYZ' },
]

export default function NumericKeypad({ onDigit, onBackspace }) {
  return (
    <div className="bg-[#F1F2F6] pt-3 pb-5 px-2 select-none">
      <div className="grid grid-cols-3 gap-2">
        {KEYS.map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => onDigit(item.num)}
            className="bg-white active:bg-gray-200 rounded-xl h-12 flex flex-col items-center justify-center shadow-sm transition"
          >
            <span className="text-xl font-medium text-gray-900 leading-none">
              {item.num}
            </span>

            <span className="text-[9px] font-bold tracking-widest text-gray-500 mt-0.5 h-2.5">
              {item.sub}
            </span>
          </button>
        ))}

        <div />

        <button
          type="button"
          onClick={() => onDigit('0')}
          className="bg-white active:bg-gray-200 rounded-xl h-12 flex items-center justify-center shadow-sm transition"
        >
          <span className="text-xl font-medium text-gray-900">0</span>
        </button>

        <button
          type="button"
          onClick={onBackspace}
          className="bg-white active:bg-gray-200 rounded-xl h-12 flex items-center justify-center shadow-sm text-gray-800 transition"
          aria-label="Delete last digit"
        >
          <Delete className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
