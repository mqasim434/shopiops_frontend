import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Package, Briefcase, Activity, CheckCircle2 } from 'lucide-react'
import { getMe } from '@/api/auth.api'
import { getProductCount } from '@/api/products.api'
import { getJobs } from '@/api/bulkEditor.api'
import { useAuthStore } from '@/store/authStore'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatDate, truncate, truncateId } from '@/lib/utils'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { setStoreInfo } = useAuthStore()

  const { data: meData, isLoading: meLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: getMe,
  })

  const { data: countData, isLoading: countLoading } = useQuery({
    queryKey: ['products', 'count'],
    queryFn: getProductCount,
  })

  const { data: jobsData, isLoading: jobsLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
  })

  useEffect(() => {
    if (meData) {
      setStoreInfo(meData)
    }
  }, [meData, setStoreInfo])

  const jobsList = Array.isArray(jobsData) ? jobsData : []
  const recentJobs = jobsList.slice(0, 5)
  const lastJob = jobsList[0]
  const totalProducts = countData?.count ?? 0

  const stats = [
    {
      label: 'Total Products',
      value: countLoading ? '…' : totalProducts.toLocaleString(),
      icon: Package,
      color: 'text-violet-400',
    },
    {
      label: 'Total Jobs Run',
      value: jobsLoading ? '…' : jobsList.length.toLocaleString(),
      icon: Briefcase,
      color: 'text-cyan-400',
    },
    {
      label: 'Last Job Status',
      value: lastJob ? (
        <StatusBadge status={lastJob.status} />
      ) : (
        <span className="text-[#666666]">No jobs yet</span>
      ),
      icon: Activity,
      color: 'text-yellow-400',
    },
    {
      label: 'Store Connected',
      value: (
        <span className="inline-flex items-center gap-2 text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          Connected
        </span>
      ),
      icon: CheckCircle2,
      color: 'text-green-400',
    },
  ]

  if (meLoading) {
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
        <h1 className="text-2xl font-bold text-[#f5f5f5]">Dashboard</h1>
        <p className="mt-1 text-sm text-[#666666]">
          Overview of your store and recent activity
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#666666]">{stat.label}</p>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div className="mt-3 text-2xl font-bold text-[#f5f5f5]">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 glass-card overflow-hidden">
        <div className="border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-[#f5f5f5]">Recent Jobs</h2>
        </div>

        {jobsLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : recentJobs.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job ID</TableHead>
                <TableHead>Instruction</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentJobs.map((job) => (
                <TableRow
                  key={job.id}
                  className="cursor-pointer"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  <TableCell className="font-mono text-sm">
                    {truncateId(job.id)}
                  </TableCell>
                  <TableCell>{truncate(job.instruction || job.prompt, 50)}</TableCell>
                  <TableCell>
                    <StatusBadge status={job.status} />
                  </TableCell>
                  <TableCell>{job.total ?? '—'}</TableCell>
                  <TableCell>{formatDate(job.created_at || job.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="px-6 py-12 text-center text-sm text-[#666666]">
            No jobs yet. Try the{' '}
            <button
              type="button"
              onClick={() => navigate('/bulk-editor')}
              className="text-violet-400 hover:underline"
            >
              Bulk Editor
            </button>{' '}
            to get started.
          </div>
        )}
      </div>
    </motion.div>
  )
}
