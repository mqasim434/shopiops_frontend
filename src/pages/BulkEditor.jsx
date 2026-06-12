import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Eye, Play } from 'lucide-react'
import toast from 'react-hot-toast'
import { previewBulkEdit, createBulkJob } from '@/api/bulkEditor.api'
import { getErrorMessage } from '@/api/axios'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { AIProcessingIndicator } from '@/components/ui/LoadingSpinner'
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

export default function BulkEditor() {
  const navigate = useNavigate()
  const [instruction, setInstruction] = useState('')
  const [fieldKey, setFieldKey] = useState('')
  const [previewing, setPreviewing] = useState(false)
  const [running, setRunning] = useState(false)
  const [previewResults, setPreviewResults] = useState(null)

  const resultsList = previewResults?.preview || []

  const handlePreview = async () => {
    if (!instruction.trim()) {
      toast.error('Please describe what you want to do')
      return
    }

    setPreviewing(true)
    setPreviewResults(null)
    try {
      const data = await previewBulkEdit({
        instruction: instruction.trim(),
      })
      setPreviewResults(data)
      toast.success(`Preview ready — ${data.preview?.length ?? 0} products`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setPreviewing(false)
    }
  }

  const handleRunJob = async () => {
    if (!instruction.trim() || !fieldKey.trim()) {
      toast.error('Please fill in all fields')
      return
    }

    setRunning(true)
    try {
      const data = await createBulkJob({
        instruction: instruction.trim(),
        fieldKey: fieldKey.trim(),
      })
      toast.success('Bulk edit job created!')
      navigate(`/jobs/${data.id}`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setRunning(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#f5f5f5]">AI Bulk Editor</h1>
        <p className="mt-1 text-sm text-[#666666]">
          Describe your bulk edit in natural language and let AI do the work
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Panel — Config */}
        <div className="glass-card flex flex-col p-6">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
            <h2 className="text-lg font-semibold text-[#f5f5f5]">Configuration</h2>
          </div>

          <div className="flex flex-1 flex-col gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#666666]">
                Describe what you want to do
              </label>
              <Textarea
                placeholder="e.g. Fill the material metafield by reading product titles"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                className="min-h-[160px] text-base"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#666666]">
                Target metafield key
              </label>
              <Input
                placeholder="e.g. custom.material"
                value={fieldKey}
                onChange={(e) => setFieldKey(e.target.value)}
              />
            </div>

            {previewing && (
              <AIProcessingIndicator message="AI is analyzing your products" />
            )}

            <div className="mt-auto flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handlePreview}
                disabled={previewing || running}
              >
                <Eye className="h-4 w-4" />
                Preview with AI
              </Button>
              <Button
                className="flex-1"
                onClick={handleRunJob}
                disabled={previewing || running}
              >
                {running ? (
                  'Creating job…'
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Run Bulk Edit
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Right Panel — Preview */}
        <div className="glass-card flex flex-col p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-[#f5f5f5]">Preview Results</h2>
          </div>

          {previewing ? (
            <div className="flex flex-1 items-center justify-center py-16">
              <AIProcessingIndicator />
            </div>
          ) : resultsList.length > 0 ? (
            <div className="flex-1 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Title</TableHead>
                    <TableHead>AI Suggested Value</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resultsList.map((result, index) => (
                    <TableRow key={result.productId || result.product_id || index}>
                      <TableCell className="font-medium">
                        {result.productTitle || result.product_title || '—'}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {result.suggestedValue || result.suggested_value || '—'}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status="pending" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState
              icon={Sparkles}
              title="No preview yet"
              description="Enter your instructions and click Preview with AI to see suggested changes before applying."
            />
          )}
        </div>
      </div>
    </motion.div>
  )
}
