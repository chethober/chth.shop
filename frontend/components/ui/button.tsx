import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { buttonClasses } from '@/chth-kit/contract.js'
import { cn } from '@/lib/utils'

/** Kit v2 button: variant solid | soft | outline | ghost, tone, size sm | md | lg. */
export type ButtonVariant = 'solid' | 'soft' | 'outline' | 'ghost'
export type ButtonTone = 'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  tone?: ButtonTone
  size?: ButtonSize
  /** Square button whose accessible name is aria-label. */
  iconOnly?: boolean
  block?: boolean
  loading?: boolean
  /** Sets aria-invalid. */
  invalid?: boolean
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'solid',
      tone,
      size = 'md',
      iconOnly = false,
      block = false,
      loading = false,
      invalid = false,
      asChild = false,
      type,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'
    const resolvedTone = tone ?? (variant === 'solid' ? 'accent' : 'neutral')
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? 'button')}
        disabled={asChild ? undefined : disabled || loading}
        aria-busy={loading || undefined}
        aria-invalid={invalid || undefined}
        className={cn(
          buttonClasses({ variant, tone: resolvedTone, size, iconOnly, block, loading, invalid }),
          className
        )}
        {...props}
      >
        {children}
      </Comp>
    )
  }
)
Button.displayName = 'Button'

export { Button }
