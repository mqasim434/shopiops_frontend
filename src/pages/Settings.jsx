import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Store, Shield, Zap } from 'lucide-react'
import { getMe } from '@/api/auth.api'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatDate } from '@/lib/utils'

export default function Settings() {
  const { data, isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: getMe,
  })

  const storeInfo = data

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#f5f5f5]">Settings</h1>
        <p className="mt-1 text-sm text-[#666666]">
          Manage your store connection and preferences
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <Store className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-semibold text-[#f5f5f5]">Store Connection</h2>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
              <span className="text-sm text-[#666666]">Store Domain</span>
              <span className="text-sm text-[#f5f5f5]">
                {storeInfo?.shop_domain || storeInfo?.shopDomain || '—'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
              <span className="text-sm text-[#666666]">Status</span>
              <StatusBadge status="active" />
            </div>
            {storeInfo?.connected_at && (
              <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
                <span className="text-sm text-[#666666]">Connected Since</span>
                <span className="text-sm text-[#f5f5f5]">
                  {formatDate(storeInfo.connected_at)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-violet-400" />
            <h2 className="text-lg font-semibold text-[#f5f5f5]">About Shopiops</h2>
          </div>
          <div className="space-y-3 text-sm text-[#666666]">
            <p>
              Shopiops is an AI-powered bulk product editor for Shopify merchants.
              Use natural language to update metafields and product data at scale.
            </p>
            <div className="flex items-center gap-2 text-[#f5f5f5]">
              <Zap className="h-4 w-4 text-violet-400" />
              <span>Version 1.0.0</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
