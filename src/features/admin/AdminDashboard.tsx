// @features/admin/AdminDashboard.tsx
import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '@store/auth.store'
import { useMissionStore } from '@store/mission.store'
import { useUserStore } from '@store/user.store'

function AdminOverview() {
  const { missions, fetchMissions } = useMissionStore()
  const { users, fetchUsers } = useUserStore()
  
  useEffect(() => {
    fetchMissions()
    fetchUsers()
  }, [])
  
  const pendingProviders = users.filter(u => u.role === 'PROVIDER' && !u.isVerified)
  const activeMissions = missions.filter(m => m.status === 'IN_PROGRESS')
  const pendingMissions = missions.filter(m => m.status === 'PENDING')
  
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Dashboard Overview</h2>
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-blue-600">{pendingProviders.length}</div>
          <div className="text-gray-600">Pending Provider Approvals</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-green-600">{activeMissions.length}</div>
          <div className="text-gray-600">Active Missions</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-yellow-600">{pendingMissions.length}</div>
          <div className="text-gray-600">Pending Missions</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-purple-600">{users.length}</div>
          <div className="text-gray-600">Total Users</div>
        </div>
      </div>
    </div>
  )
}

function LiveMapView() {
  const { missions } = useMissionStore()
  
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Live Mission Map</h2>
      <div className="bg-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-600">Map integration would show missions in Tunisia</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
          <div className="text-green-600">🟢 Pending: {missions.filter(m => m.status === 'PENDING').length}</div>
          <div className="text-blue-600">🔵 In Progress: {missions.filter(m => m.status === 'IN_PROGRESS').length}</div>
          <div className="text-gray-600">⚪ Completed: {missions.filter(m => m.status === 'COMPLETED').length}</div>
        </div>
      </div>
    </div>
  )
}

function ProviderApprovals() {
  const { users, fetchUsers, approveProvider, banUser } = useUserStore()
  const [loading, setLoading] = useState(false)
  
  const pendingProviders = users.filter(u => u.role === 'PROVIDER' && !u.isVerified)
  
  const handleApprove = async (userId: string) => {
    setLoading(true)
    await approveProvider(userId)
    await fetchUsers()
    setLoading(false)
  }
  
  const handleBan = async (userId: string) => {
    if (confirm('Ban this user? This will block their CIN, vehicle chassis, and device.')) {
      setLoading(true)
      await banUser(userId)
      await fetchUsers()
      setLoading(false)
    }
  }
  
  if (pendingProviders.length === 0) {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Provider Approvals</h2>
        <p className="text-gray-600">No pending provider approvals.</p>
      </div>
    )
  }
  
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Provider Approvals</h2>
      <div className="space-y-4">
        {pendingProviders.map(provider => (
          <div key={provider.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{provider.name}</p>
                <p className="text-sm text-gray-600">{provider.email}</p>
                {provider.providerData && (
                  <div className="mt-2 text-sm">
                    <p>Company: {provider.providerData.companyName}</p>
                    <p>Phone: {provider.providerData.phone}</p>
                    <p>CIN: {provider.providerData.cinNumber}</p>
                    <p>Vehicle Chassis: {provider.providerData.vehicleChassis}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleApprove(provider.id)}
                  disabled={loading}
                  className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleBan(provider.id)}
                  disabled={loading}
                  className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                >
                  Reject / Ban
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MissionManagement() {
  const { missions, fetchMissions, closeMissionManually } = useMissionStore()
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    fetchMissions()
  }, [])
  
  const handleCloseMission = async (missionId: string) => {
    if (confirm('Manually close this mission? This will mark it as completed.')) {
      setLoading(true)
      await closeMissionManually(missionId)
      await fetchMissions()
      setLoading(false)
    }
  }
  
  const activeMissions = missions.filter(m => m.status === 'IN_PROGRESS' || m.status === 'ACCEPTED')
  
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Mission Management</h2>
      {activeMissions.length === 0 ? (
        <p className="text-gray-600">No active missions.</p>
      ) : (
        <div className="space-y-4">
          {activeMissions.map(mission => (
            <div key={mission.id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold">{mission.title}</p>
                  <p className="text-sm text-gray-600">
                    Client: {mission.clientId} | Provider: {mission.providerId || 'Not assigned'}
                  </p>
                  <p className="text-sm">Status: {mission.status}</p>
                </div>
                <button
                  onClick={() => handleCloseMission(mission.id)}
                  disabled={loading}
                  className="bg-yellow-600 text-white px-4 py-1 rounded hover:bg-yellow-700"
                >
                  Close Manually
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function AdminSidebar() {
  const location = useLocation()
  
  const links = [
    { path: '/admin', label: 'Overview' },
    { path: '/admin/live-map', label: 'Live Map' },
    { path: '/admin/approvals', label: 'Provider Approvals' },
    { path: '/admin/missions', label: 'Mission Management' },
  ]
  
  return (
    <div className="w-64 bg-gray-800 min-h-screen p-4">
      <h2 className="text-white text-xl font-bold mb-6">Admin Panel</h2>
      <nav className="space-y-2">
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`block px-4 py-2 rounded ${
              location.pathname === link.path
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<AdminOverview />} />
          <Route path="/live-map" element={<LiveMapView />} />
          <Route path="/approvals" element={<ProviderApprovals />} />
          <Route path="/missions" element={<MissionManagement />} />
        </Routes>
      </div>
    </div>
  )
}