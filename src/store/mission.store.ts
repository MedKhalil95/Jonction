// @store/mission.store.ts
import { create } from 'zustand'

export interface Mission {
  id: string
  title: string
  category: string
  subcategory: string
  description: string
  location: string
  latitude?: string
  longitude?: string
  budget: number
  startDate: string
  endDate: string
  requiresHeavyEquipment: boolean
  weight?: string
  dimensions?: string
  status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  clientId: string
  providerId?: string
  pinCode?: string
  completedAt?: string
  createdAt: string
}

interface MissionState {
  missions: Mission[]
  fetchMissions: (filters?: any) => Promise<void>
  publishMission: (mission: Omit<Mission, 'id'>) => Promise<void>
  acceptMission: (missionId: string) => Promise<void>
  cancelMission: (missionId: string) => Promise<void>
  generatePinCode: (missionId: string) => Promise<string>
  closeMissionManually: (missionId: string) => Promise<void>
}

// Mock data store
let mockMissions: Mission[] = [
  {
    id: '1',
    title: 'Need Bulldozer for Site Preparation',
    category: 'BTP',
    subcategory: 'Bulldozer',
    description: 'Need a bulldozer for land clearing at construction site',
    location: 'Tunis',
    latitude: '36.8065',
    longitude: '10.1815',
    budget: 500,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 86400000).toISOString(),
    requiresHeavyEquipment: true,
    weight: '20',
    dimensions: '5m × 2.5m × 3m',
    status: 'PENDING',
    clientId: 'client-1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Agricultural Tractor Needed',
    category: 'AGRI',
    subcategory: 'Labour (Tracteur)',
    description: 'Tractor for deep plowing in agricultural land',
    location: 'Sousse',
    latitude: '35.8256',
    longitude: '10.6367',
    budget: 300,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 172800000).toISOString(),
    requiresHeavyEquipment: true,
    weight: '10',
    dimensions: '4m × 2m × 2.5m',
    status: 'PENDING',
    clientId: 'client-2',
    createdAt: new Date().toISOString(),
  },
]

export const useMissionStore = create<MissionState>((set, get) => ({
  missions: [],
  
  fetchMissions: async (filters = {}) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    let filtered = [...mockMissions]
    
    if (filters.status) {
      filtered = filtered.filter(m => m.status === filters.status)
    }
    if (filters.clientId) {
      filtered = filtered.filter(m => m.clientId === filters.clientId)
    }
    if (filters.providerId) {
      filtered = filtered.filter(m => m.providerId === filters.providerId)
    }
    
    set({ missions: filtered })
  },
  
  publishMission: async (mission) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const newMission: Mission = {
      ...mission,
      id: Date.now().toString(),
      status: 'PENDING',
    }
    mockMissions.push(newMission)
    set({ missions: [...get().missions, newMission] })
  },
  
  acceptMission: async (missionId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const mission = mockMissions.find(m => m.id === missionId)
    if (mission) {
      mission.status = 'ACCEPTED'
      mission.providerId = 'current-provider-id'
      set({ missions: mockMissions })
    }
  },
  
  cancelMission: async (missionId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const mission = mockMissions.find(m => m.id === missionId)
    if (mission) {
      mission.status = 'CANCELLED'
      set({ missions: mockMissions })
    }
  },
  
  generatePinCode: async (missionId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const pin = Math.floor(1000 + Math.random() * 9000).toString()
    const mission = mockMissions.find(m => m.id === missionId)
    if (mission) {
      mission.pinCode = pin
      mission.status = 'IN_PROGRESS'
      set({ missions: mockMissions })
    }
    return pin
  },
  
  closeMissionManually: async (missionId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const mission = mockMissions.find(m => m.id === missionId)
    if (mission) {
      mission.status = 'COMPLETED'
      mission.completedAt = new Date().toISOString()
      set({ missions: mockMissions })
    }
  },
}))