import { leadStatusLabels, type LeadStatus } from '@/services/crm/leadStatus'

export const formatPrice = (value?: number | null) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—'
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`
}

export const formatDate = (value?: string | Date | null) => {
  if (!value) return '—'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export const formatStatus = (value?: string | null) =>
  value && value in leadStatusLabels ? leadStatusLabels[value as LeadStatus] : value || '—'

export const formatPhone = (value?: string | null) => {
  const phone = value?.trim()
  if (!phone) return '—'

  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    const normalized = digits.startsWith('8') ? `7${digits.slice(1)}` : digits
    return `+${normalized[0]} (${normalized.slice(1, 4)}) ${normalized.slice(4, 7)}-${normalized.slice(7, 9)}-${normalized.slice(9)}`
  }

  return phone
}
