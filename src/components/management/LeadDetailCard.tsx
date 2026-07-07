import { LeadStatusBadge } from '@/components/management/LeadStatusBadge'
import { formatDate, formatPhone, formatPrice } from '@/lib/format'
import type { Lead, Product, User } from '@/payload-types'

type PersonRelation = number | null | User | undefined
type ProductRelation = number | null | Product | undefined

const personName = (value: PersonRelation) =>
  value && typeof value === 'object' ? value.name || value.email || `#${value.id}` : '—'

const productName = (value: ProductRelation) =>
  value && typeof value === 'object' ? value.title : ''

const row = (label: string, value: unknown) => (
  <div className="management-detail-row">
    <span>{label}</span>
    <strong>{value ? String(value) : '—'}</strong>
  </div>
)

export function LeadDetailCard({ lead }: { lead: Lead }) {
  return (
    <div className="management-card management-detail">
      <div className="management-detail-grid">
        <section>
          <h2>Контакт</h2>
          {row('Клиент', lead.name)}
          {row('Телефон', formatPhone(lead.phone))}
          {row('Email', lead.email)}
          {row('Город', lead.city)}
          {row('Источник', lead.source)}
        </section>
        <section>
          <h2>CRM</h2>
          <div className="management-detail-row">
            <span>Статус</span>
            <strong><LeadStatusBadge status={lead.status} /></strong>
          </div>
          {row('Ответственный', personName(lead.responsible || lead.manager))}
          {row('Взят в работу', formatDate(lead.takenAt))}
          {row('Последний контакт', formatDate(lead.lastContactAt))}
          {row('Статус изменён', formatDate(lead.statusChangedAt))}
        </section>
      </div>

      <section>
        <h2>Товар и комплектация</h2>
        {row('Товар', lead.productTitle || productName(lead.interestedProduct) || productName(lead.product))}
        {row('Размер', lead.selectedWidthLabel)}
        {row('ЛДСП', lead.selectedMaterialName)}
        {row('Ткань', lead.selectedFabricName)}
        {row('Опции', lead.selectedOptionsText)}
        <p className="management-summary">{lead.configurationSummary || 'Комплектация не заполнена.'}</p>
      </section>

      <div className="management-detail-grid">
        <section>
          <h2>Цена</h2>
          {row('Предварительная цена', formatPrice(lead.preliminaryPrice))}
        </section>
        <section>
          <h2>Комментарии</h2>
          {row('Клиент', lead.clientComment || lead.comment)}
          {row('Менеджер', lead.managerComment)}
          {row('Причина отказа', lead.refusalReason)}
        </section>
      </div>

      <details className="management-json">
        <summary>Технический JSON configuration</summary>
        <pre>{JSON.stringify(lead.configuration || {}, null, 2)}</pre>
      </details>
    </div>
  )
}
