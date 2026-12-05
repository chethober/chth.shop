import { Badge, type BadgeTone } from '@/components/ui/badge'
import type { Order, OrderStatus, PaymentStatus } from '@/types'

export const ORDER_STEPS: OrderStatus[] = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED']

export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  PENDING: { label: 'Pending', tone: 'warning' },
  CONFIRMED: { label: 'Confirmed', tone: 'info' },
  SHIPPED: { label: 'Shipped', tone: 'accent' },
  DELIVERED: { label: 'Delivered', tone: 'success' },
  CANCELLED: { label: 'Cancelled', tone: 'danger' },
}

export function isActiveOrder(status: OrderStatus) {
  return status === 'PENDING' || status === 'CONFIRMED' || status === 'SHIPPED'
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, tone } = ORDER_STATUS[status] ?? { label: status, tone: 'neutral' as const }
  return (
    <Badge tone={tone}>
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </Badge>
  )
}

export const PAYMENT_STATUS: Record<PaymentStatus, { label: string; tone: BadgeTone }> = {
  UNPAID: { label: 'Unpaid', tone: 'warning' },
  WAITING: { label: 'Awaiting payment', tone: 'warning' },
  CONFIRMING: { label: 'Confirming on-chain', tone: 'info' },
  PAID: { label: 'Paid', tone: 'success' },
  PARTIALLY_PAID: { label: 'Partially paid', tone: 'danger' },
  EXPIRED: { label: 'Payment expired', tone: 'neutral' },
  FAILED: { label: 'Payment failed', tone: 'danger' },
  REFUNDED: { label: 'Refunded', tone: 'neutral' },
}

/** Whether the buyer can (re)start the crypto payment for this order. */
export function canPayOrder(order: Pick<Order, 'status' | 'paymentStatus'>) {
  return order.status === 'PENDING' && ['UNPAID', 'WAITING', 'EXPIRED', 'FAILED'].includes(order.paymentStatus)
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const { label, tone } = PAYMENT_STATUS[status] ?? { label: status, tone: 'neutral' as const }
  return <Badge tone={tone}>{label}</Badge>
}
