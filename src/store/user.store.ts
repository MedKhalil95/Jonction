// @store/user.store.ts
import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
  role: string
  isVerified?: boolean
  providerData?: any
  isBanned?: boolean
  bannedIdentifiers?: {
    cin?: string
    vehicleChassis?: string
    deviceId?: string
  }
}

interface UserState {
  users: User[]
  fetchUsers: () => Promise<void>
  approveProvider: (userId: string) => Promise<void>
  banUser: (userId: string) => Promise<void>
}

let mockUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@jonction.com',
    role: 'ADMIN',
    isVerified: true,
  },
  {
    id: 'provider-pending-1',
    name: 'Pending Provider',
    email: 'provider@test.com',
    role: 'PROVIDER',
    isVerified: false,
    providerData: {
      companyName: 'Test Transport Co',
      phone: '12345678',
      cinNumber: '12345678',
      vehicleChassis: 'ABC123XYZ',
    }
  }
]

export const useUserStore = create<UserState>((set) => ({
  users: [],
  
  fetchUsers: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    set({ users: mockUsers })
  },
  
  approveProvider: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const user = mockUsers.find(u => u.id === userId)
    if (user) {
      user.isVerified = true
      set({ users: mockUsers })
    }
  },
  
  banUser: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const user = mockUsers.find(u => u.id === userId)
    if (user) {
      user.isBanned = true
      user.isVerified = false
      set({ users: mockUsers })
    }
  },
}))