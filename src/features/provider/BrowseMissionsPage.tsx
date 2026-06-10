// @features/provider/BrowseMissionsPage.tsx
import { useState, useEffect } from 'react'
import { useMissionStore } from '@store/mission.store'
import { useAuthStore } from '@store/auth.store'
import { useWalletStore } from '@store/wallet.store'

export default function BrowseMissionsPage() {
  const { user } = useAuthStore()
  const { missions, fetchMissions, acceptMission } = useMissionStore()
  const { wallet, fetchWallet } = useWalletStore()
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)
  
  useEffect(() => {
    loadData()
    // Simulate getting user location
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
      })
    }
  }, [])
  
  const loadData = async () => {
    setLoading(true)
    await fetchMissions({ status: 'PENDING' })
    await fetchWallet()
    setLoading(false)
  }
  
  const handleAccept = async (missionId: string) => {
    // Check if provider can accept more missions
    if (user?.currentMissions && user.currentMissions >= 1 && user.role === 'PROVIDER') {
      alert('You already have an active mission. Complete it before accepting another.')
      return
    }
    
    // Check wallet debt
    if (wallet?.debt && wallet.debt > 30) {
      alert('Your wallet debt exceeds 30 TND. Please clear your debt to accept new missions.')
      return
    }
    
    if (confirm('Accept this mission?')) {
      await acceptMission(missionId)
      await loadData()
    }
  }
  
  const getDistance = (missionLat: number, missionLng: number) => {
    if (!userLocation) return null
    // Simplified distance calculation
    const latDiff = missionLat - userLocation.lat
    const lngDiff = missionLng - userLocation.lng
    return Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111 // Rough km conversion
  }
  
  const filteredMissions = missions.filter(mission => {
    if (filter === 'nearby' && mission.latitude && mission.longitude) {
      const distance = getDistance(parseFloat(mission.latitude), parseFloat(mission.longitude))
      return distance && distance <= 20 // Within 20km
    }
    return true
  })
  
  if (loading) {
    return <div className="text-center py-8">Loading missions...</div>
  }
  
  if (missions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No missions available at the moment.</p>
        <p className="text-gray-500 text-sm mt-2">Check back later for new opportunities.</p>
      </div>
    )
  }
  
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Available Missions</h1>
        
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border border-gray-300 rounded"
        >
          <option value="all">All Missions</option>
          <option value="nearby">Nearby (within 20km)</option>
        </select>
      </div>
      
      {wallet && wallet.debt > 0 && (
        <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-yellow-800">
            ⚠️ Outstanding debt: {wallet.debt} TND. Please clear your debt to continue accepting missions.
          </p>
        </div>
      )}
      
      <div className="space-y-4">
        {filteredMissions.map(mission => {
          const distance = mission.latitude && mission.longitude 
            ? getDistance(parseFloat(mission.latitude), parseFloat(mission.longitude))
            : null
          
          return (
            <div key={mission.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{mission.title}</h3>
                  <p className="text-gray-600 text-sm">
                    {mission.category} / {mission.subcategory}
                  </p>
                </div>
                {distance && (
                  <span className="text-sm text-blue-600">
                    📍 {distance.toFixed(1)} km away
                  </span>
                )}
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-700">{mission.description}</p>
                  <div className="mt-2 text-sm text-gray-600">
                    <p>📍 Location: {mission.location}</p>
                    <p>💰 Budget: {mission.budget} TND</p>
                    <p>📅 Date: {new Date(mission.startDate).toLocaleDateString()}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded">
                  <p className="font-medium">Requirements:</p>
                  {mission.requiresHeavyEquipment && (
                    <p className="text-sm">⚙️ Heavy equipment required</p>
                  )}
                  {mission.weight && (
                    <p className="text-sm">Weight capacity: {mission.weight} tons</p>
                  )}
                  {mission.dimensions && (
                    <p className="text-sm">Dimensions: {mission.dimensions}</p>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => handleAccept(mission.id)}
                disabled={wallet?.debt > 30}
                className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
              >
                Accept Mission
              </button>
            </div>
          )
        })}
      </div>
      
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">ℹ️ Commission Information</h3>
        <p className="text-sm text-gray-700">
          A 7% commission will be charged on completed missions. The commission is automatically 
          deducted from your wallet when the client provides the completion PIN code.
        </p>
      </div>
    </div>
  )
}