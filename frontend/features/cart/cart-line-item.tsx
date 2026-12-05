'use client'

import { motion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { ProductImage } from '@/components/shared/product-image'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { describeOptions, getProductTypeLabel } from '@/lib/products'
import type { CartItem } from '@/types'
import { useLocale, useT } from '@/lib/i18n'

interface CartLineItemProps {
  item: CartItem
  index: number
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

export function CartLineItem({ item, index, onQuantityChange, onRemove }: CartLineItemProps) {
  const t = useT()
  const { locale } = useLocale()
  const price = item.unitPrice
  const image = { imageUrl: item.options.previewUrl ?? item.product?.imageUrl, type: item.type, name: item.name }

  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
    >
      <ProductImage product={image} className="size-18 shrink-0 rounded-xl border border-border" />

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-foreground">{item.name}</h3>
        <p className="text-xs text-muted-foreground">
          {[
            getProductTypeLabel(item.type),
            describeOptions(item.options),
            item.product?.store ? `@${item.product.store.username}` : 'Your design',
          ]
            .filter(Boolean)
            .join(' · ')}
        </p>
        <p className="mt-1 text-sm font-semibold tabular-nums text-foreground">{formatPrice(price, locale)}</p>
      </div>

      <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-0.5">
        <Button
          variant="ghost"
          size="sm" iconOnly
          className="size-7"
          onClick={() => onQuantityChange(item.quantity - 1)}
          disabled={item.quantity <= 1}
          aria-label={t("Decrease quantity")}
        >
          <Minus />
        </Button>
        <span className="w-6 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
        <Button
          variant="ghost"
          size="sm" iconOnly
          className="size-7"
          onClick={() => onQuantityChange(item.quantity + 1)}
          disabled={item.quantity >= 99}
          aria-label={t("Increase quantity")}
        >
          <Plus />
        </Button>
      </div>

      <p className="hidden w-20 text-end text-sm font-semibold tabular-nums text-foreground sm:block">
        {formatPrice(price * item.quantity, locale)}
      </p>

      <Button
        variant="ghost"
        size="sm" iconOnly
        onClick={onRemove}
        aria-label={t("Remove item")}
        className="hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 />
      </Button>
    </motion.li>
  )
}
