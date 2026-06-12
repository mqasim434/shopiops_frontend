import { Button } from '@/components/ui/button'

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
      {Icon && (
        <div className="mb-4 rounded-xl bg-white/5 p-4">
          <Icon className="h-8 w-8 text-[#666666]" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-[#f5f5f5]">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-[#666666]">{description}</p>
      {actionLabel && onAction && (
        <Button className="mt-6" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
