import { create } from 'zustand'

const TOKEN_KEY = 'shopiops_token'

export const useAuthStore = create((set, get) => ({
  token: localStorage.getItem(TOKEN_KEY),
  storeInfo: null,

  setToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token)
    set({ token })
  },

  setStoreInfo: (storeInfo) => set({ storeInfo }),

  clearToken: () => {
    localStorage.removeItem(TOKEN_KEY)
    set({ token: null, storeInfo: null })
  },

  isAuthenticated: () => !!get().token,
}))
