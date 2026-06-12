import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Search, Package, ChevronLeft, ChevronRight } from 'lucide-react'
import { getProducts } from '@/api/products.api'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ProductDrawer } from '@/components/products/ProductDrawer'
import { formatDate } from '@/lib/utils'

export default function Products() {
  const [search, setSearch] = useState('')
  const [pageInfo, setPageInfo] = useState(null)
  const [cursorHistory, setCursorHistory] = useState([])
  const [selectedProductId, setSelectedProductId] = useState(null)

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['products', pageInfo],
    queryFn: () => getProducts({ limit: 50, pageInfo }),
  })

  const productsList = data?.products || []
  const pagination = data?.pagination || {}

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return productsList
    const query = search.toLowerCase()
    return productsList.filter((p) =>
      p.title?.toLowerCase().includes(query),
    )
  }, [productsList, search])

  const handleNextPage = () => {
    const next = pagination.nextPage
    if (next) {
      setCursorHistory((prev) => [...prev, pageInfo])
      setPageInfo(next)
    }
  }

  const handlePrevPage = () => {
    if (cursorHistory.length > 0) {
      const prev = cursorHistory[cursorHistory.length - 1]
      setCursorHistory((h) => h.slice(0, -1))
      setPageInfo(prev)
    }
  }

  const hasNext = !!pagination.nextPage
  const hasPrev = cursorHistory.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#f5f5f5]">Products</h1>
          <p className="mt-1 text-sm text-[#666666]">
            Browse and inspect your Shopify products
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
          <Input
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-24">
            <LoadingSpinner size="lg" />
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Variants</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow
                    key={product.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedProductId(product.id)}
                  >
                    <TableCell>
                      {product.image?.src || product.featured_image?.src ? (
                        <img
                          src={product.image?.src || product.featured_image?.src}
                          alt=""
                          className="h-10 w-10 rounded-lg border border-white/10 object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5">
                          <Package className="h-4 w-4 text-[#666666]" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{product.title}</TableCell>
                    <TableCell>
                      <StatusBadge status={product.status} />
                    </TableCell>
                    <TableCell>{product.variants?.length ?? '—'}</TableCell>
                    <TableCell>
                      {formatDate(product.created_at || product.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {!search && (
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevPage}
                  disabled={!hasPrev || isFetching}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <span className="text-sm text-[#666666]">
                  {isFetching ? 'Loading…' : `${filteredProducts.length} products`}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={!hasNext || isFetching}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <EmptyState
            icon={Package}
            title="No products found"
            description={
              search
                ? 'Try adjusting your search terms'
                : 'Your store has no products yet, or they could not be loaded.'
            }
          />
        )}
      </div>

      <ProductDrawer
        productId={selectedProductId}
        onClose={() => setSelectedProductId(null)}
      />
    </motion.div>
  )
}
