// @store/wallet.store.ts
import { create } from 'zustand'

interface Wallet {
  debt: number
  totalPaid: number
}

export interface WalletState {
  wallet: Wallet | null
  fetchWallet: () => Promise<void>
  payCommission: (amount: number) => Promise<void>
}

let mockWallet: Wallet = { debt: 45, totalPaid: 150 }

export const useWalletStore = create<WalletState>((set) => ({
  wallet: null,
  
  fetchWallet: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    set({ wallet: mockWallet })
  },
  
  payCommission: async (amount) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    mockWallet = {
      debt: mockWallet.debt - amount,
      totalPaid: mockWallet.totalPaid + amount
    }
    set({ wallet: mockWallet })
  },
}))