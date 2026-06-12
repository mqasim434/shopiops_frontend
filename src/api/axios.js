import axios from 'axios'
import { useAuthStore } from '@/store/authStore'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://shopiops-backend.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shopiops_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearToken()
      if (window.location.pathname !== '/connect') {
        window.location.href = '/connect'
      }
    }
    return Promise.reject(error)
  },
)

export default api

export function unwrapData(payload) {
  if (payload && payload.success === true && 'data' in payload) {
    return payload.data
  }
  return payload
}

export function getErrorMessage(error) {
  const body = error.response?.data
  return (
    body?.error?.message ||
    body?.message ||
    error.message ||
    'Something went wrong'
  )
}
