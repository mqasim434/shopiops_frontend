import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { X, Package } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { getProduct } from '@/api/products.api'
import { getProductMetafields } from '@/api/metafields.api'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatDate } from '@/lib/utils'

export function ProductDrawer({ productId, onClose }) {
  const { data: product, isLoading: productLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProduct(productId),
    enabled: !!productId,
  })

  const { data: metafieldsData, isLoading: metafieldsLoading } = useQuery({
    queryKey: ['metafields', productId],
    queryFn: () => getProductMetafields(productId),
    enabled: !!productId,
  })

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const productData = product
  const metafieldsList = Array.isArray(metafieldsData) ? metafieldsData : []

  return (
    <AnimatePresence>
      {productId && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col border-l border-[#2a2a2a] bg-[#1a1a1a]"
          >
            <div className="flex items-center justify-between border-b border-[#2a2a2a] px-6 py-4">
              <h2 className="text-lg font-semibold text-[#f5f5f5]">Product Details</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-[#666666] transition-colors hover:bg-white/5 hover:text-[#f5f5f5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {productLoading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner />
                </div>
              ) : productData ? (
                <div className="space-y-6">
                  <div className="flex gap-4">
                    {productData.image?.src || productData.featured_image?.src ? (
                      <img
                        src={productData.image?.src || productData.featured_image?.src}
                        alt={productData.title}
                        className="h-24 w-24 rounded-xl border border-white/10 object-cover"
                      />
                    ) : (
                      <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                        <Package className="h-8 w-8 text-[#666666]" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-semibold text-[#f5f5f5]">
                        {productData.title}
                      </h3>
                      <div className="mt-2">
                        <StatusBadge status={productData.status} />
                      </div>
                      <p className="mt-2 text-sm text-[#666666]">
                        Created {formatDate(productData.created_at || productData.createdAt)}
                      </p>
                    </div>
                  </div>

                  {productData.body_html || productData.description ? (
                    <div className="glass-card p-4">
                      <h4 className="mb-2 text-sm font-medium text-[#666666]">Description</h4>
                      <div
                        className="prose prose-invert max-w-none text-sm text-[#f5f5f5]"
                        dangerouslySetInnerHTML={{
                          __html: productData.body_html || productData.description,
                        }}
                      />
                    </div>
                  ) : null}

                  <div className="glass-card p-4">
                    <h4 className="mb-3 text-sm font-medium text-[#666666]">
                      Variants ({productData.variants?.length || 0})
                    </h4>
                    <div className="space-y-2">
                      {(productData.variants || []).slice(0, 5).map((variant) => (
                        <div
                          key={variant.id}
                          className="flex justify-between rounded-lg bg-white/5 px-3 py-2 text-sm"
                        >
                          <span className="text-[#f5f5f5]">{variant.title}</span>
                          <span className="text-[#666666]">
                            {variant.price ? `$${variant.price}` : '—'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card p-4">
                    <h4 className="mb-3 text-sm font-medium text-[#666666]">Metafields</h4>
                    {metafieldsLoading ? (
                      <LoadingSpinner size="sm" />
                    ) : metafieldsList.length > 0 ? (
                      <div className="space-y-2">
                        {metafieldsList.map((field, index) => (
                          <div
                            key={field.id || index}
                            className="rounded-lg bg-white/5 px-3 py-2"
                          >
                            <p className="text-xs text-[#666666]">
                              {field.namespace}.{field.key}
                            </p>
                            <p className="mt-1 text-sm text-[#f5f5f5]">
                              {field.value || '—'}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#666666]">No metafields found</p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-center text-[#666666]">Product not found</p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
