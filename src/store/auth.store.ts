// @store/auth.store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  name: string
  email: string
  role: 'CLIENT' | 'PROVIDER' | 'ADMIN'
  isVerified?: boolean
  currentMissions?: number
  providerData?: {
    companyName: string
    phone: string
    cinNumber: string
    vehicleChassis: string
    isVerified: boolean
  }
}

interface AuthState {
  user: User | null
  login: (user: User) => void
  logout: () => void
  updateUser: (updates: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
    }),
    { name: 'auth-storage' }
  )
)