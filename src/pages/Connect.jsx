import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { connectStore } from '@/api/auth.api'
import { getErrorMessage } from '@/api/axios'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function Connect() {
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated())
  const setToken = useAuthStore((state) => state.setToken)
  const [connecting, setConnecting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleConnect = async () => {
    setConnecting(true)
    try {
      const data = await connectStore()
      const token = data?.token
      if (!token) {
        throw new Error('No token received from server')
      }
      setToken(token)
      if (data.store) {
        useAuthStore.getState().setStoreInfo(data.store)
      }
      toast.success('Store connected successfully!')
      navigate('/dashboard')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setConnecting(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0f0f0f] p-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card relative w-full max-w-md p-8 text-center"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500">
          <Zap className="h-7 w-7 text-white" />
        </div>

        <h1 className="text-2xl font-bold text-[#f5f5f5]">Shopiops</h1>
        <h2 className="mt-4 text-xl font-semibold text-[#f5f5f5]">
          Connect your Shopify Store
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#666666]">
          Shopiops uses AI to bulk edit your Shopify products and metafields.
          Connect your store to get started with intelligent product management.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#666666]">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          <span>AI-powered bulk editing for Shopify merchants</span>
        </div>

        <Button
          size="lg"
          className="mt-8 w-full"
          onClick={handleConnect}
          disabled={connecting}
        >
          {connecting ? (
            <>
              <LoadingSpinner size="sm" />
              Connecting…
            </>
          ) : (
            'Connect Store'
          )}
        </Button>
      </motion.div>
    </div>
  )
}
