import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowLeft, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { getJob, getJobResults, applyJob } from '@/api/bulkEditor.api'
import { getErrorMessage } from '@/api/axios'
import { useJobStore } from '@/store/jobStore'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatDate } from '@/lib/utils'
import { useState } from 'react'

export default function JobDetail() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { setCurrentJob, setResults } = useJobStore()
  const [applying, setApplying] = useState(false)

  const { data: jobData, isLoading: jobLoading } = useQuery({
    queryKey: ['job', jobId],
    queryFn: () => getJob(jobId),
  })

  const { data: resultsData, isLoading: resultsLoading } = useQuery({
    queryKey: ['job-results', jobId],
    queryFn: () => getJobResults(jobId),
  })

  const job = jobData
  const resultsList = Array.isArray(resultsData) ? resultsData : []

  useEffect(() => {
    if (job) setCurrentJob(job)
  }, [job, setCurrentJob])

  useEffect(() => {
    if (resultsData) {
      setResults(Array.isArray(resultsData) ? resultsData : [])
    }
  }, [resultsData, setResults])

  const handleApply = async () => {
    setApplying(true)
    try {
      await applyJob(jobId)
      toast.success('Changes applied to Shopify!')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setApplying(false)
    }
  }

  const isLoading = jobLoading || resultsLoading
  const canApply = job?.status === 'completed'

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!job) {
    return (
      <div className="text-center py-24">
        <p className="text-[#666666]">Job not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/jobs')}>
          Back to Jobs
        </Button>
      </div>
    )
  }

  const processed = job.processed ?? 0
  const total = job.total ?? 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Button
        variant="ghost"
        size="sm"
        className="mb-6 -ml-2"
        onClick={() => navigate('/jobs')}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Jobs
      </Button>

      <div className="glass-card mb-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-[#f5f5f5]">Job Details</h1>
              <StatusBadge status={job.status} />
            </div>
            <p className="mt-3 text-sm text-[#666666]">
              {job.instruction || job.prompt || 'No instruction provided'}
            </p>
            <p className="mt-2 text-xs text-[#666666]">
              Created {formatDate(job.created_at || job.createdAt)}
            </p>
          </div>
          {canApply && (
            <Button onClick={handleApply} disabled={applying}>
              <Upload className="h-4 w-4" />
              {applying ? 'Applying…' : 'Apply to Shopify'}
            </Button>
          )}
        </div>

        <div className="mt-6">
          <ProgressBar value={processed} max={total} />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-[#f5f5f5]">Results</h2>
        </div>

        {resultsList.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Title</TableHead>
                <TableHead>Field Key</TableHead>
                <TableHead>AI Value</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resultsList.map((result, index) => (
                <TableRow key={result.id || result.product_id || index}>
                  <TableCell className="font-medium">
                    {result.product_title || result.title || '—'}
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {result.field_key || result.fieldKey || job.field_key || '—'}
                  </TableCell>
                  <TableCell>
                    {result.ai_value || result.suggested_value || result.value || '—'}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={result.status || 'pending'} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="px-6 py-12 text-center text-sm text-[#666666]">
            No results available for this job yet.
          </div>
        )}
      </div>
    </motion.div>
  )
}
