import { cn } from '@/lib/utils'

const statusConfig = {
  processing: {
    label: 'Processing',
    dot: 'bg-yellow-400 animate-pulse',
    text: 'text-yellow-400',
  },
  pending: {
    label: 'Pending',
    dot: 'bg-yellow-400',
    text: 'text-yellow-400',
  },
  completed: {
    label: 'Completed',
    dot: 'bg-blue-400',
    text: 'text-blue-400',
  },
  applied: {
    label: 'Applied',
    dot: 'bg-green-400',
    text: 'text-green-400',
  },
  active: {
    label: 'Active',
    dot: 'bg-green-400',
    text: 'text-green-400',
  },
  draft: {
    label: 'Draft',
    dot: 'bg-[#666666]',
    text: 'text-[#666666]',
  },
  failed: {
    label: 'Failed',
    dot: 'bg-red-400',
    text: 'text-red-400',
  },
}

export function StatusBadge({ status, className }) {
  const normalized = status?.toLowerCase?.() || 'pending'
  const config = statusConfig[normalized] || statusConfig.pending

  return (
    <span className={cn('inline-flex items-center gap-2 text-sm', config.text, className)}>
      <span className={cn('h-2 w-2 rounded-full', config.dot)} />
      {config.label}
    </span>
  )
}
