import Link from 'next/link'

import { formatDate } from '@/lib/format'
import type { Lead, Task, User } from '@/payload-types'

type PersonRelation = number | null | User | undefined
type LeadRelation = number | null | Lead | undefined

const personName = (value: PersonRelation) =>
  value && typeof value === 'object' ? value.name || value.email || `#${value.id}` : '—'

const leadLink = (value: LeadRelation) =>
  value && typeof value === 'object' ? (
    <Link href={`/management/leads/${value.id}`}>{value.name || `Лид #${value.id}`}</Link>
  ) : (
    '—'
  )

const taskTypeLabels: Record<string, string> = {
  calculation: 'Расчёт',
  call: 'Звонок',
  delivery_check: 'Проверка доставки',
  follow_up: 'Follow-up',
  invoice: 'Счёт',
  other: 'Другое',
  production_check: 'Проверка производства',
}

const taskStatusLabels: Record<string, string> = {
  canceled: 'Отменена',
  done: 'Готово',
  in_progress: 'В работе',
  open: 'Открыта',
}

export function TasksTable({ currentTime, tasks }: { currentTime: number; tasks: Task[] }) {
  if (!tasks.length) return <div className="management-empty">Задач пока нет.</div>

  return (
    <div className="management-table-wrap">
      <table className="management-table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Тип</th>
            <th>Лид</th>
            <th>Ответственный</th>
            <th>Срок</th>
            <th>Статус</th>
            <th>Приоритет</th>
            <th>Просрочена</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const due = task.dueAt || task.dueDate
            const overdue = due && !['done', 'canceled'].includes(task.status) && new Date(due).getTime() < currentTime

            return (
              <tr className={overdue ? 'management-overdue' : ''} key={task.id}>
                <td>{task.title}</td>
                <td>{taskTypeLabels[task.type] || task.type || '—'}</td>
                <td>
                  {leadLink(task.lead)}
                </td>
                <td>{personName(task.responsible || task.assignee)}</td>
                <td className="management-nowrap">{formatDate(due)}</td>
                <td>{taskStatusLabels[task.status] || task.status || '—'}</td>
                <td>{task.priority || 'normal'}</td>
                <td>{overdue ? 'Да' : 'Нет'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
