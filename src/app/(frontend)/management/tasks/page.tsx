import config from '@payload-config'
import { getPayload } from 'payload'

import { ManagementShell } from '@/components/management/ManagementShell'
import { TasksTable } from '@/components/management/TasksTable'
import { hasManagementAccess, ManagementAccessGate } from '@/services/crm/managementAccess'

const renderReferenceTime = Date.now()

type Props = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

export default async function ManagementTasksPage({ searchParams }: Props) {
  const params = await searchParams
  if (!(await hasManagementAccess(params))) return <ManagementAccessGate />

  const payload = await getPayload({ config })
  const tasks = await payload.find({
    collection: 'tasks',
    depth: 1,
    limit: 100,
    overrideAccess: true,
    sort: 'dueAt',
  })

  return (
    <ManagementShell title="Задачи менеджеров">
      <TasksTable currentTime={renderReferenceTime} tasks={tasks.docs} />
    </ManagementShell>
  )
}
