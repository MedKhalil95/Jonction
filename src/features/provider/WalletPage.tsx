// @features/provider/WalletPage.tsx
import { useState, useEffect } from 'react'
import { useWalletStore } from '@store/wallet.store'
import { useMissionStore } from '@store/mission.store'

export default function WalletPage() {
  const { wallet, fetchWallet, payCommission } = useWalletStore()
  const { missions, fetchMissions } = useMissionStore()
  const [loading, setLoading] = useState(true)
  const [paymentAmount, setPaymentAmount] = useState('')
  
  useEffect(() => {
    loadData()
  }, [])
  
  const loadData = async () => {
    setLoading(true)
    await fetchWallet()
    await fetchMissions({ providerId: 'current-user-id' })
    setLoading(false)
  }
  
  const handlePayment = async () => {
    const amount = parseFloat(paymentAmount)
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount')
      return
    }
    
    if (amount > (wallet?.debt || 0)) {
      alert('Payment amount exceeds outstanding debt')
      return
    }
    
    await payCommission(amount)
    setPaymentAmount('')
    await loadData()
  }
  
  if (loading) {
    return <div className="text-center py-8">Loading wallet data...</div>
  }
  
  const completedMissions = missions.filter(m => m.status === 'COMPLETED' && m.providerId === 'current-user-id')
  const totalEarned = completedMissions.reduce((sum, m) => sum + (m.budget || 0), 0)
  const totalCommission = totalEarned * 0.07
  
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Wallet</h1>
      
      {/* Wallet Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-gray-600 text-sm mb-1">Total Commission Owed</div>
          <div className="text-2xl font-bold text-red-600">{wallet?.debt?.toFixed(2) || '0.00'} TND</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-gray-600 text-sm mb-1">Total Earned</div>
          <div className="text-2xl font-bold text-green-600">{totalEarned.toFixed(2)} TND</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-gray-600 text-sm mb-1">Total Commission Paid</div>
          <div className="text-2xl font-bold text-blue-600">{totalCommission.toFixed(2)} TND</div>
        </div>
      </div>
      
      {/* Outstanding Debt Alert */}
      {wallet?.debt && wallet.debt > 30 && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded">
          <p className="text-red-800 font-semibold">⚠️ Debt Limit Exceeded</p>
          <p className="text-red-700 text-sm">
            Your outstanding debt of {wallet.debt} TND exceeds the limit of 30 TND.
            You cannot accept new missions until you clear your debt.
          </p>
        </div>
      )}
      
      {/* Payment Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Pay Commission</h2>
        <div className="flex gap-4">
          <input
            type="number"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(e.target.value)}
            placeholder="Amount in TND"
            className="flex-1 p-2 border border-gray-300 rounded"
          />
          <button
            onClick={handlePayment}
            disabled={!wallet?.debt || wallet.debt === 0}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            Pay Now
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Payment will be processed via Clic to Pay. Commission is 7% of the mission budget.
        </p>
      </div>
      
      {/* Completed Missions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Completed Missions</h2>
        
        {completedMissions.length === 0 ? (
          <p className="text-gray-600">No completed missions yet.</p>
        ) : (
          <div className="space-y-3">
            {completedMissions.map(mission => {
              const commission = (mission.budget || 0) * 0.07
              const isPaid = false // Would check payment status
              
              return (
                <div key={mission.id} className="border-b pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{mission.title}</p>
                      <p className="text-sm text-gray-600">
                        Budget: {mission.budget} TND | Commission: {commission.toFixed(2)} TND
                      </p>
                      <p className="text-xs text-gray-500">
                        Completed: {new Date(mission.completedAt || '').toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${isPaid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {isPaid ? 'Paid' : 'Pending'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}