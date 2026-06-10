// @types/index.ts
export type UserRole = 'CLIENT' | 'PROVIDER' | 'ADMIN'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  isVerified?: boolean
  isBanned?: boolean
  currentMissions?: number
  providerData?: ProviderData
}

export interface ProviderData {
  companyName: string
  phone: string
  cinNumber: string
  vehicleChassis: string
  isVerified: boolean
  hasOwnerDriverBadge?: boolean
}

export interface Mission {
  id: string
  title: string
  category: string
  subcategory: string
  description: string
  location: string
  latitude?: number
  longitude?: number
  budget: number
  startDate: Date
  endDate: Date
  requiresHeavyEquipment: boolean
  weight?: number
  dimensions?: string
  status: MissionStatus
  clientId: string
  providerId?: string
  pinCode?: string
  completedAt?: Date
  createdAt: Date
}

export type MissionStatus = 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

export interface Wallet {
  userId: string
  debt: number
  totalPaid: number
  transactions: Transaction[]
}

export interface Transaction {
  id: string
  amount: number
  type: 'COMMISSION' | 'PAYMENT'
  missionId?: string
  createdAt: Date
}