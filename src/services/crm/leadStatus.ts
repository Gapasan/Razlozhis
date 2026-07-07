export const leadStatuses = [
  'new',
  'in_processing',
  'consultation',
  'calculation',
  'invoice_sent',
  'paid',
  'production',
  'ready_to_ship',
  'delivery',
  'delivered',
  'closed',
  'lost',
] as const

export type LeadStatus = (typeof leadStatuses)[number]

export const leadStatusLabels: Record<LeadStatus, string> = {
  new: 'Новая заявка',
  in_processing: 'Взята в обработку',
  consultation: 'Консультация',
  calculation: 'Расчёт проекта',
  invoice_sent: 'Счёт выставлен',
  paid: 'Оплачен / предоплата',
  production: 'В производстве',
  ready_to_ship: 'Готов к отгрузке',
  delivery: 'Передан в доставку',
  delivered: 'Доставлен',
  closed: 'Закрыт',
  lost: 'Отказ',
}

export const leadStatusOptions = leadStatuses.map((status) => ({
  label: leadStatusLabels[status],
  value: status,
}))

export const workingLeadStatuses: LeadStatus[] = [
  'in_processing',
  'consultation',
  'calculation',
  'invoice_sent',
  'paid',
  'production',
  'ready_to_ship',
  'delivery',
]

export function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === 'string' && leadStatuses.includes(value as LeadStatus)
}
