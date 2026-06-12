import { cn } from '@/lib/utils'

export function LoadingSpinner({ className, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-[3px]',
  }

  return (
    <div
      className={cn(
        'animate-spin rounded-full border-violet-600 border-t-transparent',
        sizeClasses[size],
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  )
}

export function AIProcessingIndicator({ message = 'AI is thinking' }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-violet-500/20 bg-violet-500/5 px-4 py-3">
      <LoadingSpinner size="sm" />
      <span className="text-sm text-[#f5f5f5]">
        {message}
        <span className="inline-flex w-6">
          <span className="animate-pulse">.</span>
          <span className="animate-pulse [animation-delay:150ms]">.</span>
          <span className="animate-pulse [animation-delay:300ms]">.</span>
        </span>
      </span>
    </div>
  )
}
