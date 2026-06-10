// @features/client/PublishMissionPage.tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMissionStore } from '../../store/mission.store'

const CATEGORIES: Record<string, string[]> = {
  DRILLING: ['Sondeuse', 'Foreuse de surface', 'Curage', 'Compresseurs', 'Carottage'],
  BTP: ['Trax', 'Tractopelle', 'Pelle hydraulique', 'Bulldozer', 'Fenwick', 'Grue télescopique', 'Booklin'],
  AGRI: ['Labour (Tracteur)', 'Moissonneuse', 'Plateaux foin', 'Bétaillères', 'Labour profond'],
  LOGISTICS: ['Porte-char', 'Conteneurs', 'Fret lourd', 'Déménagement'],
  TRANSPORT: ['Bus', 'Transport de personnes', '4x4 touristiques', 'Excursion']
}

export default function PublishMissionPage() {
  const navigate = useNavigate()
  const { publishMission } = useMissionStore()
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    subcategory: '',
    description: '',
    location: '',
    latitude: '',
    longitude: '',
    budget: '',
    startDate: '',
    endDate: '',
    requiresHeavyEquipment: false,
    weight: '',
    dimensions: ''
  })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      await publishMission({
        ...formData,
        budget: parseFloat(formData.budget),
        status: 'PENDING',
        createdAt: new Date().toISOString(),
        clientId: 'current-user-id'
      } as any)
      navigate('/my-missions')
    } catch (error) {
      console.error('Failed to publish mission:', error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Publish a New Mission</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2">Mission Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => {
                setFormData({...formData, category: e.target.value, subcategory: ''})
              }}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select category</option>
              {Object.keys(CATEGORIES).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2">Subcategory</label>
            <select
              value={formData.subcategory}
              onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              required
              disabled={!formData.category}
            >
              <option value="">Select subcategory</option>
              {formData.category && CATEGORIES[formData.category]?.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="City or address"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2">Latitude (optional)</label>
            <input
              type="text"
              value={formData.latitude}
              onChange={(e) => setFormData({...formData, latitude: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="GPS coordinate"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Longitude (optional)</label>
            <input
              type="text"
              value={formData.longitude}
              onChange={(e) => setFormData({...formData, longitude: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="GPS coordinate"
            />
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded"
            rows={4}
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2">Budget (TND)</label>
            <input
              type="number"
              value={formData.budget}
              onChange={(e) => setFormData({...formData, budget: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Start Date</label>
            <input
              type="datetime-local"
              value={formData.startDate}
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2">End Date</label>
            <input
              type="datetime-local"
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
        </div>
        
        <div className="mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.requiresHeavyEquipment}
              onChange={(e) => setFormData({...formData, requiresHeavyEquipment: e.target.checked})}
              className="mr-2"
            />
            Requires heavy equipment
          </label>
        </div>
        
        {formData.requiresHeavyEquipment && (
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2">Weight (tons)</label>
              <input
                type="text"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Dimensions (L×W×H)</label>
              <input
                type="text"
                value={formData.dimensions}
                onChange={(e) => setFormData({...formData, dimensions: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded"
                placeholder="e.g., 5m × 2.5m × 3m"
              />
            </div>
          </div>
        )}
        
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-blue-400"
          >
            {submitting ? 'Publishing...' : 'Publish Mission'}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
      
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h3 className="font-semibold mb-2">📌 Geo-Priority Information</h3>
        <p className="text-sm text-gray-700">
          Your mission will first be shown to providers within a 20km radius for the first 5 minutes.
          This gives local providers priority access to your mission.
        </p>
      </div>
    </div>
  )
}