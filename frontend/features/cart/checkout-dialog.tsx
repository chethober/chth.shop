'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Bitcoin, CheckCircle2, MapPin } from 'lucide-react'
import { toast } from '@/lib/toast'
import { CopyButton } from '@/components/shared/copy-button'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import api from '@/lib/api'
import type { Cart, Order } from '@/types'
import { PaymentOptions } from '@/features/checkout/payment-options'
import { formatPrice } from '@/lib/format'
import { OrderSummary } from './order-summary'
import { useLocale, useT } from '@/lib/i18n'

interface CheckoutDialogProps {
  cart: Cart
  open: boolean
  onOpenChange: (open: boolean) => void
  onOrderPlaced: () => void
}

export function CheckoutDialog({ cart, open, onOpenChange, onOrderPlaced }: CheckoutDialogProps) {
  const t = useT()
  const { locale } = useLocale()
  const [shippingAddress, setShippingAddress] = useState('')
  const [isPlacing, setIsPlacing] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)

  const close = () => {
    onOpenChange(false)
    setOrder(null)
  }

  const placeOrder = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!shippingAddress.trim()) return

    setIsPlacing(true)
    try {
      const created = await api.orders.create(shippingAddress.trim())
      setOrder(created)
      setShippingAddress('')
      onOrderPlaced()
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : 'Could not place your order')
    } finally {
      setIsPlacing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
      <DialogContent className="max-w-lg">
        {order ? (
          <div className="space-y-5 py-4 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="size-9" />
            </div>
            <div className="space-y-1.5">
              <DialogTitle className="text-xl">{t("Order created")}</DialogTitle>
              <DialogDescription>{t("Pay now and we'll start printing.")}</DialogDescription>
              <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                {t("Order ID:")} <code className="font-semibold text-foreground">{order.id.slice(0, 8).toUpperCase()}</code>
                <CopyButton value={order.id} label={t("Copy order ID")} />
              </p>
            </div>
            {order.discount > 0 && (
              <p className="text-xs font-medium text-success">
                Welcome discount: −{formatPrice(order.discount, locale)} · you pay {formatPrice(order.total, locale)}
              </p>
            )}
            <PaymentOptions orderId={order.id} className="text-start" />
            <div className="flex flex-col justify-center gap-2 sm:flex-row">
              <Button asChild variant="outline">
                <Link href="/account?tab=orders" onClick={close}>
                  {t("View orders")}
                </Link>
              </Button>
              <Button variant="outline" onClick={close}>
                {t("Close")}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={placeOrder} className="space-y-5">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Bitcoin className="size-5" />
                {t("Checkout")}
              </DialogTitle>
              <DialogDescription>
                {t("Enter your shipping details, then pay from your TON wallet or with any major coin.")}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-1.5">
              <Label htmlFor="shipping-address">
                <MapPin className="size-3.5" />
                {t("Shipping address")}
              </Label>
              <Textarea
                id="shipping-address"
                required
                rows={3}
                value={shippingAddress}
                onChange={(event) => setShippingAddress(event.target.value)}
                placeholder={t("Street, city, postal code, country")}
              />
            </div>

            <OrderSummary cart={cart} className="rounded-xl border border-border bg-muted/30 p-4" />

            <DialogFooter>
              <Button variant="outline" onClick={close}>
                {t("Cancel")}
              </Button>
              <Button type="submit" disabled={isPlacing || !shippingAddress.trim()}>
                {isPlacing ? <Spinner /> : <Bitcoin />}
                {isPlacing ? 'Creating order…' : 'Continue to payment'}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
