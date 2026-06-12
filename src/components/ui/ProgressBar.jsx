import { cn } from '@/lib/utils'

export function ProgressBar({ value = 0, max = 100, className, showLabel = true }) {
  const percentage = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-[#666666]">Progress</span>
          <span className="text-[#f5f5f5]">
            {value} / {max} ({percentage}%)
          </span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
