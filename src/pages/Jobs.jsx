import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { getJobs } from '@/api/bulkEditor.api'
import { useJobStore } from '@/store/jobStore'
import { useEffect } from 'react'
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
import { formatDate, truncate, truncateId } from '@/lib/utils'

export default function Jobs() {
  const navigate = useNavigate()
  const setJobs = useJobStore((state) => state.setJobs)

  const { data, isLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
  })

  const jobsList = Array.isArray(data) ? data : []

  useEffect(() => {
    if (data) {
      setJobs(Array.isArray(data) ? data : [])
    }
  }, [data, setJobs])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#f5f5f5]">Job History</h1>
        <p className="mt-1 text-sm text-[#666666]">
          View and manage your bulk edit jobs
        </p>
      </div>

      <div className="glass-card overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-24">
            <LoadingSpinner size="lg" />
          </div>
        ) : jobsList.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job ID</TableHead>
                <TableHead>Instruction</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Products</TableHead>
                <TableHead>Processed</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobsList.map((job) => (
                <TableRow
                  key={job.id}
                  className="cursor-pointer"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  <TableCell className="font-mono text-sm">
                    {truncateId(job.id)}
                  </TableCell>
                  <TableCell title={job.instruction || job.prompt}>
                    {truncate(job.instruction || job.prompt, 50)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={job.status} />
                  </TableCell>
                  <TableCell>{job.total ?? '—'}</TableCell>
                  <TableCell>{job.processed ?? '—'}</TableCell>
                  <TableCell>{formatDate(job.created_at || job.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <EmptyState
            icon={Briefcase}
            title="No jobs yet"
            description="Run your first bulk edit from the AI Bulk Editor to see job history here."
            actionLabel="Go to Bulk Editor"
            onAction={() => navigate('/bulk-editor')}
          />
        )}
      </div>
    </motion.div>
  )
}
