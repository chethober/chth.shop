import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

/** The kit empty state. The action slot stays a React node so a page can pass its own buttons. */
export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('chth-empty', className)}>
      <div className="chth-empty__icon" aria-hidden>
        <Icon className="size-6" />
      </div>
      <p className="chth-empty__title">{title}</p>
      {description ? <p className="chth-empty__text">{description}</p> : null}
      {action ? <div className="mt-4 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  )
}
