import config from '@payload-config'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { LeadActionsPanel } from '@/components/management/LeadActionsPanel'
import { LeadDetailCard } from '@/components/management/LeadDetailCard'
import { ManagementShell } from '@/components/management/ManagementShell'
import type { Lead, User } from '@/payload-types'
import { hasManagementAccess, ManagementAccessGate } from '@/services/crm/managementAccess'

type Props = {
  params: Promise<{ id: string }>
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

export default async function ManagementLeadPage({ params, searchParams }: Props) {
  const query = await searchParams
  if (!(await hasManagementAccess(query))) return <ManagementAccessGate />

  const { id } = await params
  const leadId = Number(id)
  if (!Number.isInteger(leadId)) notFound()

  const payload = await getPayload({ config })

  let lead: Lead
  let users: { docs: User[] }

  try {
    ;[lead, users] = await Promise.all([
      payload.findByID({
        collection: 'leads',
        depth: 2,
        id: leadId,
        overrideAccess: true,
      }),
      payload.find({
        collection: 'users',
        depth: 0,
        limit: 100,
        overrideAccess: true,
      }),
    ])
  } catch {
    notFound()
  }

  return (
    <ManagementShell title={`Лид #${lead.id}`}>
      <div className="management-backline">
        <Link href="/management/leads">← Все лиды</Link>
      </div>
      <div className="management-lead-layout">
        <LeadDetailCard lead={lead} />
        <LeadActionsPanel lead={lead} users={users.docs} />
      </div>
    </ManagementShell>
  )
}
