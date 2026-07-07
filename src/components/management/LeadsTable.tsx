import Link from 'next/link'

import { LeadStatusBadge } from '@/components/management/LeadStatusBadge'
import { formatDate, formatPhone, formatPrice } from '@/lib/format'
import type { Lead, Product, User } from '@/payload-types'

type PersonRelation = number | null | User | undefined
type ProductRelation = number | null | Product | undefined

const personName = (value: PersonRelation) =>
  value && typeof value === 'object' ? value.name || value.email || `#${value.id}` : '—'

const productName = (value: ProductRelation) =>
  value && typeof value === 'object' ? value.title : ''

export function LeadsTable({ leads }: { leads: Lead[] }) {
  if (!leads.length) {
    return <div className="management-empty">Лидов пока нет.</div>
  }

  return (
    <div className="management-table-wrap">
      <table className="management-table">
        <thead>
          <tr>
            <th>Имя</th>
            <th>Телефон</th>
            <th>Город</th>
            <th>Статус</th>
            <th>Товар</th>
            <th>Цена</th>
            <th>Ответственный</th>
            <th>Создан</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr
              className={lead.status === 'lost' || (!lead.responsible && !lead.manager) ? 'management-problem-row' : ''}
              key={lead.id}
            >
              <td>{lead.name}</td>
              <td className="management-nowrap">{formatPhone(lead.phone)}</td>
              <td>{lead.city || '—'}</td>
              <td><LeadStatusBadge status={lead.status} /></td>
              <td>{lead.productTitle || productName(lead.interestedProduct) || productName(lead.product) || '—'}</td>
              <td className="management-nowrap">{formatPrice(lead.preliminaryPrice)}</td>
              <td>{personName(lead.responsible || lead.manager)}</td>
              <td>{formatDate(lead.createdAt)}</td>
              <td>
                <Link className="management-link-button" href={`/management/leads/${lead.id}`}>
                  Открыть
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
