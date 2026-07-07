import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'

import { LeadsTable } from '@/components/management/LeadsTable'
import { ManagementShell } from '@/components/management/ManagementShell'
import { MetricCard } from '@/components/management/MetricCard'
import { formatPrice } from '@/lib/format'
import { getDashboardMetrics } from '@/services/crm/dashboardMetrics'
import { hasManagementAccess, ManagementAccessGate } from '@/services/crm/managementAccess'

type Props = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

export default async function ManagementDashboard({ searchParams }: Props) {
  const params = await searchParams
  if (!(await hasManagementAccess(params))) return <ManagementAccessGate />

  const payload = await getPayload({ config })
  const metrics = await getDashboardMetrics(payload)

  return (
    <ManagementShell title="Дашборд собственника">
      <div className="management-quick-links">
        <Link href="/management/leads">Все лиды</Link>
        <Link href="/management/tasks">Задачи</Link>
        <Link href="/admin">Payload Admin</Link>
        <Link href="/catalog">Каталог</Link>
      </div>

      <div className="management-metrics-grid">
        <MetricCard label="Всего лидов" value={metrics.totalLeads} />
        <MetricCard label="Новые" value={metrics.newLeads} />
        <MetricCard label="В работе" value={metrics.leadsInWork} />
        <MetricCard label="Сегодня" value={metrics.leadsToday} />
        <MetricCard label="Сумма расчётов" value={formatPrice(metrics.totalPreliminaryAmount)} />
        <MetricCard label="Средний чек" value={formatPrice(metrics.averagePreliminaryCheck)} />
        <MetricCard label="Без ответственного" value={metrics.unassignedLeads} />
        <MetricCard label="Просроченные задачи" value={metrics.overdueTasks} />
        <MetricCard label="Отказы" value={metrics.lostLeads} />
      </div>

      <section className="management-section">
        <h2>Последние 10 лидов</h2>
        <LeadsTable leads={metrics.recentLeads} />
      </section>

      <section className="management-section">
        <h2>Проблемные лиды</h2>
        <LeadsTable leads={metrics.problemLeads} />
      </section>

      <div className="management-two-columns">
        <section className="management-card">
          <h2>Топ товаров по заявкам</h2>
          <ol className="management-top-list">
            {metrics.topProducts.map((item) => <li key={item.label}><span>{item.label}</span><strong>{item.count}</strong></li>)}
          </ol>
        </section>
        <section className="management-card">
          <h2>Топ опций по заявкам</h2>
          <ol className="management-top-list">
            {metrics.topOptions.map((item) => <li key={item.label}><span>{item.label}</span><strong>{item.count}</strong></li>)}
          </ol>
        </section>
      </div>
    </ManagementShell>
  )
}
