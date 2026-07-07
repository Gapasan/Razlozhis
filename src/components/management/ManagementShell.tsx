import type { ReactNode } from 'react'

import { ManagementNav } from '@/components/management/ManagementNav'

export function ManagementShell({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  return (
    <main className="management-page">
      <section className="management-shell">
        <div className="management-header">
          <div>
            <p>Razlozhis.ru CRM-light</p>
            <h1>{title}</h1>
          </div>
          <ManagementNav />
        </div>
        {children}
      </section>
    </main>
  )
}
