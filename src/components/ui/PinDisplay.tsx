import { useState } from 'react'
import clsx from 'clsx'

export function PinDisplay({ pin }: { pin: string }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-2xl shadow-sm border">
      <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">
        Code de validation
      </p>
      <div
        className={clsx(
          'flex gap-3 transition-all duration-300',
          !revealed && 'blur-md select-none'
        )}
      >
        {pin.split('').map((digit, i) => (
          <span
            key={i}
            className="w-14 h-16 flex items-center justify-center
                       text-3xl font-bold rounded-xl bg-brand-50
                       border-2 border-brand-500 text-brand-900"
          >
            {digit}
          </span>
        ))}
      </div>
      <button
        onClick={() => setRevealed((r) => !r)}
        className="text-sm text-brand-500 underline"
      >
        {revealed ? 'Masquer' : 'Révéler le code'}
      </button>
      <p className="text-xs text-gray-400 text-center max-w-xs">
        Ne donnez ce code qu'une fois le travail terminé et vérifié.
      </p>
    </div>
  )
}