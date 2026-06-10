// @features/home/HomePage.tsx
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/auth.store'

export default function HomePage() {
  const { user } = useAuthStore()
  
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Jonction
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Connecting heavy transport, construction, and tourism professionals
        </p>
        {!user && (
          <div className="flex gap-4 justify-center">
            <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Login
            </Link>
            <Link to="/register" className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700">
              Register
            </Link>
          </div>
        )}
      </div>
      
      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 py-12">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl mb-4">🚛</div>
          <h3 className="text-xl font-semibold mb-2">For Clients</h3>
          <p className="text-gray-600">Publish your transportation needs and find reliable providers</p>
          {user?.role === 'CLIENT' && (
            <Link to="/publish" className="inline-block mt-4 text-blue-600 hover:underline">
              Publish Mission →
            </Link>
          )}
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl mb-4">👨‍🔧</div>
          <h3 className="text-xl font-semibold mb-2">For Providers</h3>
          <p className="text-gray-600">Browse missions and grow your business with our platform</p>
          {user?.role === 'PROVIDER' && (
            <Link to="/missions" className="inline-block mt-4 text-blue-600 hover:underline">
              Browse Missions →
            </Link>
          )}
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl mb-4">⚙️</div>
          <h3 className="text-xl font-semibold mb-2">Admin Control</h3>
          <p className="text-gray-600">Full oversight of missions, users, and platform operations</p>
          {user?.role === 'ADMIN' && (
            <Link to="/admin" className="inline-block mt-4 text-blue-600 hover:underline">
              Go to Dashboard →
            </Link>
          )}
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="bg-gray-100 rounded-lg p-8 my-12 text-center">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-gray-600">Active Providers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">1000+</div>
            <div className="text-gray-600">Missions Completed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </div>
  )
}