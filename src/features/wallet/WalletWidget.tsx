import type { Wallet } from '@types'
import clsx from 'clsx'

export function WalletWidget({ wallet }: { wallet: Wallet }) {
  const pct = (wallet.debtDT / wallet.debtCeiling) * 100

  return (
    <div className={clsx(
      'p-4 rounded-xl border-2',
      wallet.isBlocked ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
    )}>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm font-medium text-gray-600">Dette plateforme</span>
        <span className={clsx(
          'text-2xl font-bold',
          wallet.isBlocked ? 'text-red-600' : 'text-gray-900'
        )}>
          {wallet.debtDT.toFixed(2)} DT
        </span>
      </div>

      {/* Debt progress bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={clsx(
            'h-full rounded-full transition-all',
            pct > 80 ? 'bg-red-500' : pct > 50 ? 'bg-amber-400' : 'bg-emerald-500'
          )}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1">
        Plafond : {wallet.debtCeiling} DT
      </p>

      {wallet.isBlocked && (
        <div className="mt-3 p-2 bg-red-100 rounded-lg text-sm text-red-700 font-medium">
          ⚠️ Compte bloqué — réglez votre dette pour accepter de nouvelles missions
        </div>
      )}
    </div>
  )
}