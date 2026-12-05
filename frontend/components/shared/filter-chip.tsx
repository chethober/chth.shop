import { cn } from '@/lib/utils'

/** Kit chip used as a filter. Selected state is aria-pressed, which the kit styles. */
export function FilterChip({
  active,
  count,
  disabled,
  onClick,
  children,
}: {
  active: boolean
  count?: number
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={cn('chth-chip', disabled && 'opacity-40')}
    >
      <span className="chth-chip__label">{children}</span>
      {count !== undefined && <span className="chth-chip__count">{count}</span>}
    </button>
  )
}
