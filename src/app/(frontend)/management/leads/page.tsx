import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'

import { LeadsTable } from '@/components/management/LeadsTable'
import { ManagementShell } from '@/components/management/ManagementShell'
import { leadStatusOptions } from '@/services/crm/leadStatus'
import { hasManagementAccess, ManagementAccessGate } from '@/services/crm/managementAccess'

type Props = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

const startOfToday = () => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  return date.toISOString()
}

const buildWhere = (params: Record<string, string | string[] | undefined> = {}) => {
  const filter = typeof params.filter === 'string' ? params.filter : ''
  const status = typeof params.status === 'string' ? params.status : ''

  if (status) return { status: { equals: status } }
  if (filter === 'new') return { status: { equals: 'new' } }
  if (filter === 'work') return { status: { in: ['in_processing', 'consultation', 'calculation', 'invoice_sent'] } }
  if (filter === 'lost') return { status: { equals: 'lost' } }
  if (filter === 'today') return { createdAt: { greater_than_equal: startOfToday() } }
  if (filter === 'unassigned') {
    return {
      and: [{ responsible: { exists: false } }, { manager: { exists: false } }],
    }
  }

  return undefined
}

export default async function ManagementLeadsPage({ searchParams }: Props) {
  const params = await searchParams
  if (!(await hasManagementAccess(params))) return <ManagementAccessGate />

  const payload = await getPayload({ config })
  const leads = await payload.find({
    collection: 'leads',
    depth: 1,
    limit: 100,
    overrideAccess: true,
    sort: '-createdAt',
    where: buildWhere(params) as never,
  })

  return (
    <ManagementShell title="Лиды">
      <div className="management-filters">
        <Link href="/management/leads">Все</Link>
        <Link href="/management/leads?filter=new">Новые</Link>
        <Link href="/management/leads?filter=work">В работе</Link>
        <Link href="/management/leads?filter=unassigned">Без ответственного</Link>
        <Link href="/management/leads?filter=lost">Отказ</Link>
        <Link href="/management/leads?filter=today">Сегодня</Link>
        {leadStatusOptions.map((option) => (
          <Link href={`/management/leads?status=${option.value}`} key={option.value}>
            {option.label}
          </Link>
        ))}
      </div>
      <LeadsTable leads={leads.docs} />
    </ManagementShell>
  )
}
