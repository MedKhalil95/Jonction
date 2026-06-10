// App.tsx - Main routing with home page navigation
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@lib/queryClient'
import { useAuthStore } from '@store/auth.store'
import type { UserRole } from '@types'
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import HomePage from './features/home/HomePage'
import PublishMissionPage from './features/client/PublishMissionPage'
import ClientMissionsPage from './features/client/ClientMissionsPage'
import BrowseMissionsPage from './features/provider/BrowseMissionsPage'
import WalletPage from './features/provider/WalletPage'
import AdminDashboard from './features/admin/AdminDashboard'


// Navigation component for home page and role-based menu
function Navigation() {
  const { user, logout } = useAuthStore()
  
  if (!user) return null
  
  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">Jonction</Link>
        
        <div className="flex gap-6">
          {/* Common links for all authenticated users */}
          <Link to="/" className="hover:text-gray-300">Home</Link>
          
          {/* Client links */}
          {user.role === 'CLIENT' && (
            <>
              <Link to="/publish" className="hover:text-gray-300">Publish Mission</Link>
              <Link to="/my-missions" className="hover:text-gray-300">My Missions</Link>
            </>
          )}
          
          {/* Provider links */}
          {user.role === 'PROVIDER' && (
            <>
              <Link to="/missions" className="hover:text-gray-300">Browse Missions</Link>
              <Link to="/wallet" className="hover:text-gray-300">Wallet</Link>
            </>
          )}
          
          {/* Admin links */}
          {user.role === 'ADMIN' && (
            <Link to="/admin" className="hover:text-gray-300">Admin Dashboard</Link>
          )}
        </div>
        
        <div className="flex gap-4 items-center">
          <span className="text-sm">{user.name} ({user.role})</span>
          <button onClick={logout} className="bg-red-600 px-3 py-1 rounded hover:bg-red-700">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

// Protected route wrapper with home page return capability
function RequireRole({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to="/" replace />
  return <>{children}</>
}

// Layout wrapper that includes navigation for authenticated users
function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  if (!user) return <>{children}</>
  
  return (
    <>
      <Navigation />
      <main className="container mx-auto p-4">
        {children}
      </main>
    </>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public routes - no navigation */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Authenticated routes with navigation */}
          <Route path="/" element={
            <AuthenticatedLayout>
              <HomePage />
            </AuthenticatedLayout>
          } />
          
          <Route path="/publish" element={
            <AuthenticatedLayout>
              <RequireRole role="CLIENT"><PublishMissionPage /></RequireRole>
            </AuthenticatedLayout>
          } />
          
          <Route path="/my-missions" element={
            <AuthenticatedLayout>
              <RequireRole role="CLIENT"><ClientMissionsPage /></RequireRole>
            </AuthenticatedLayout>
          } />
          
          <Route path="/missions" element={
            <AuthenticatedLayout>
              <RequireRole role="PROVIDER"><BrowseMissionsPage /></RequireRole>
            </AuthenticatedLayout>
          } />
          
          <Route path="/wallet" element={
            <AuthenticatedLayout>
              <RequireRole role="PROVIDER"><WalletPage /></RequireRole>
            </AuthenticatedLayout>
          } />
          
          <Route path="/admin/*" element={
            <AuthenticatedLayout>
              <RequireRole role="ADMIN"><AdminDashboard /></RequireRole>
            </AuthenticatedLayout>
          } />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}