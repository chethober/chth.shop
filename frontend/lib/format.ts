import { digits } from '@/chth-kit/contract.js'

const TAG: Record<string, string> = { en: 'en-US', fa: 'fa-IR', ar: 'ar', ru: 'ru-RU', es: 'es-ES' }
const tag = (locale: string) => TAG[locale] ?? locale

/** Price in the locale's digits. Currency stays USD. */
export function formatPrice(price: number, locale = 'en'): string {
  return new Intl.NumberFormat(tag(locale), { style: 'currency', currency: 'USD' }).format(price)
}

export function formatDate(date: string | Date | number, locale = 'en'): string {
  return new Intl.DateTimeFormat(tag(locale), { year: 'numeric', month: 'long', day: 'numeric' }).format(
    new Date(date)
  )
}

/** 24-hour clock, the locale's digits, no AM/PM. */
export function formatDateTime(date: string | Date | number, locale = 'en'): string {
  return new Intl.DateTimeFormat(tag(locale), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(date))
}

/** "just now", "5 minutes ago", … falling back to a full date after a week. */
export function formatRelativeTime(date: string | Date, locale = 'en'): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)

  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${digits(Math.floor(seconds / 60), locale)} minutes ago`
  if (seconds < 86400) return `${digits(Math.floor(seconds / 3600), locale)} hours ago`
  if (seconds < 604800) return `${digits(Math.floor(seconds / 86400), locale)} days ago`
  return formatDate(date, locale)
}
