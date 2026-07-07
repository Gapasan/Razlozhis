import type { Payload } from 'payload'

import type { Lead, Product } from '@/payload-types'
import { workingLeadStatuses } from '@/services/crm/leadStatus'

type LeadProductRelation = number | null | Product | undefined

export type DashboardMetrics = {
  averagePreliminaryCheck: number
  leadsInWork: number
  leadsToday: number
  lostLeads: number
  newLeads: number
  openTasks: number
  overdueTasks: number
  paidConversion: number | null
  problemLeads: Lead[]
  recentLeads: Lead[]
  topOptions: { count: number; label: string }[]
  topProducts: { count: number; label: string }[]
  totalLeads: number
  totalPreliminaryAmount: number
  unassignedLeads: number
}

const startOfToday = () => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  return date.toISOString()
}

const productLabel = (value: LeadProductRelation, fallback = '') =>
  value && typeof value === 'object' ? value.title : fallback

const sumByLabel = (items: string[]) => {
  const counts = new Map<string, number>()
  for (const item of items) {
    const label = item.trim()
    if (!label || label === 'нет') continue
    counts.set(label, (counts.get(label) || 0) + 1)
  }

  return [...counts.entries()]
    .map(([label, count]) => ({ count, label }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
}

export async function getDashboardMetrics(payload: Payload): Promise<DashboardMetrics> {
  const today = startOfToday()
  const [leadsResult, recentLeads, problemLeads, tasksResult, overdueTasksResult] =
    await Promise.all([
      payload.find({
        collection: 'leads',
        depth: 1,
        limit: 1000,
        overrideAccess: true,
      }),
      payload.find({
        collection: 'leads',
        depth: 1,
        limit: 10,
        overrideAccess: true,
        sort: '-createdAt',
      }),
      payload.find({
        collection: 'leads',
        depth: 1,
        limit: 10,
        overrideAccess: true,
        sort: '-createdAt',
        where: {
          or: [
            { responsible: { exists: false } },
            { manager: { exists: false } },
            { status: { equals: 'lost' } },
          ],
        },
      }),
      payload.find({
        collection: 'tasks',
        depth: 1,
        limit: 500,
        overrideAccess: true,
        where: { status: { in: ['open', 'in_progress'] } },
      }),
      payload.find({
        collection: 'tasks',
        depth: 1,
        limit: 500,
        overrideAccess: true,
        where: {
          and: [{ status: { in: ['open', 'in_progress'] } }, { dueAt: { less_than: new Date().toISOString() } }],
        },
      }),
    ])

  const leads = leadsResult.docs
  const pricedLeads = leads.filter((lead) => typeof lead.preliminaryPrice === 'number')
  const totalPreliminaryAmount = pricedLeads.reduce(
    (sum, lead) => sum + Number(lead.preliminaryPrice || 0),
    0,
  )
  const newLeads = leads.filter((lead) => lead.status === 'new').length
  const paidLeads = leads.filter((lead) => lead.status === 'paid').length
  const productLabels = leads.map((lead) =>
    lead.productTitle ||
    productLabel(lead.interestedProduct) ||
    productLabel(lead.product, 'Без названия'),
  )
  const optionLabels = leads.flatMap((lead) =>
    typeof lead.selectedOptionsText === 'string' ? lead.selectedOptionsText.split(',') : [],
  )

  return {
    averagePreliminaryCheck: pricedLeads.length
      ? Math.round(totalPreliminaryAmount / pricedLeads.length)
      : 0,
    leadsInWork: leads.filter((lead) => workingLeadStatuses.includes(lead.status)).length,
    leadsToday: leads.filter((lead) => lead.createdAt && lead.createdAt >= today).length,
    lostLeads: leads.filter((lead) => lead.status === 'lost').length,
    newLeads,
    openTasks: tasksResult.totalDocs,
    overdueTasks: overdueTasksResult.totalDocs,
    paidConversion: newLeads + paidLeads > 0 ? Math.round((paidLeads / (newLeads + paidLeads)) * 100) : null,
    problemLeads: problemLeads.docs,
    recentLeads: recentLeads.docs,
    topOptions: sumByLabel(optionLabels),
    topProducts: sumByLabel(productLabels),
    totalLeads: leadsResult.totalDocs,
    totalPreliminaryAmount,
    unassignedLeads: leads.filter((lead) => !lead.responsible && !lead.manager).length,
  }
}
