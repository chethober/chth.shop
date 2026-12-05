import * as React from 'react'
import { cn } from '@/lib/utils'

/** Kit badge tones. `solid` fills the badge; otherwise the tone is a soft tint with readable text. */
export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  solid?: boolean
}

function Badge({ className, tone = 'neutral', solid = false, ...props }: BadgeProps) {
  return (
    <span
      className={cn('chth-badge', `chth-badge--${tone}`, solid && 'chth-badge--solid', className)}
      {...props}
    />
  )
}

export { Badge }
