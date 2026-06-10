// @features/client/ClientMissionsPage.tsx
import { useState, useEffect } from 'react'
import { useMissionStore } from '@store/mission.store'
import { useAuthStore } from '@store/auth.store'

export default function ClientMissionsPage() {
  const { user } = useAuthStore()
  const { missions, fetchMissions, cancelMission, generatePinCode } = useMissionStore()
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    loadMissions()
  }, [])
  
  const loadMissions = async () => {
    setLoading(true)
    await fetchMissions({ clientId: user?.id })
    setLoading(false)
  }
  
  const handleCancel = async (missionId: string) => {
    if (confirm('Are you sure you want to cancel this mission?')) {
      await cancelMission(missionId)
      await loadMissions()
    }
  }
  
  const handleComplete = async (missionId: string) => {
    const pin = await generatePinCode(missionId)
    alert(`Share this PIN code with the provider when the work is complete: ${pin}\n\n⚠️ Only share the PIN after the work is fully completed!`)
  }
  
  const getStatusBadge = (status: string) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      ACCEPTED: 'bg-blue-100 text-blue-800',
      IN_PROGRESS: 'bg-purple-100 text-purple-800',
      COMPLETED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }
  
  if (loading) {
    return <div className="text-center py-8">Loading missions...</div>
  }
  
  const userMissions = missions.filter(m => m.clientId === user?.id)
  
  if (userMissions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">You haven't published any missions yet.</p>
        <button
          onClick={() => window.location.href = '/publish'}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Publish Your First Mission
        </button>
      </div>
    )
  }
  
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Missions</h1>
      
      <div className="space-y-4">
        {userMissions.map(mission => (
          <div key={mission.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold">{mission.title}</h3>
                <p className="text-gray-600 text-sm">
                  {mission.category} / {mission.subcategory}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(mission.status)}`}>
                {mission.status}
              </span>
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
              
              {mission.providerId && (
                <div className="bg-gray-50 p-3 rounded">
                  <p className="font-medium">Provider Information</p>
                  <p className="text-sm">Provider ID: {mission.providerId}</p>
                  {mission.pinCode && (
                    <p className="text-sm text-green-600">
                      PIN Code: {mission.pinCode} (Share only after work completion)
                    </p>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex gap-3">
              {mission.status === 'PENDING' && (
                <button
                  onClick={() => handleCancel(mission.id)}
                  className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                >
                  Cancel Mission
                </button>
              )}
              
              {mission.status === 'IN_PROGRESS' && (
                <button
                  onClick={() => handleComplete(mission.id)}
                  className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                >
                  Generate Completion PIN
                </button>
              )}
              
              {mission.status === 'COMPLETED' && (
                <button
                  onClick={() => {/* View details */}}
                  className="bg-gray-600 text-white px-4 py-1 rounded hover:bg-gray-700"
                >
                  View Details
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}