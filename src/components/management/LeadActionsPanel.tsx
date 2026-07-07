'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import type { Lead, User } from '@/payload-types'
import { leadStatusOptions } from '@/services/crm/leadStatus'

const post = async (url: string, body: Record<string, unknown> = {}) => {
  const response = await fetch(url, {
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'Не удалось выполнить действие.')
  return result
}

const relationId = (value: Lead['responsible'] | Lead['manager']) =>
  value && typeof value === 'object' ? value.id : value || ''

export function LeadActionsPanel({ lead, users }: { lead: Lead; users: User[] }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isPending, setIsPending] = useState(false)

  const run = async (action: () => Promise<unknown>) => {
    setError('')
    setIsPending(true)
    try {
      await action()
      router.refresh()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Ошибка действия.')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <aside className="management-card management-actions">
      <h2>Действия с лидом</h2>
      {error ? <p className="management-error">{error}</p> : null}

      <button
        className="management-primary"
        disabled={isPending}
        onClick={() => run(() => post(`/api/management/leads/${lead.id}/take`))}
        type="button"
      >
        Взять в работу
      </button>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          run(() => post(`/api/management/leads/${lead.id}/status`, { status: data.get('status') }))
        }}
      >
        <label>
          Сменить статус
          <select defaultValue={lead.status || 'new'} name="status">
            {leadStatusOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <button disabled={isPending} type="submit">Сохранить статус</button>
      </form>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          run(() => post(`/api/management/leads/${lead.id}/assign`, { responsibleId: data.get('responsibleId') }))
        }}
      >
        <label>
          Ответственный
          <select defaultValue={relationId(lead.responsible || lead.manager)} name="responsibleId">
            <option value="">Выберите</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>{user.name || user.email}</option>
            ))}
          </select>
        </label>
        <button disabled={isPending} type="submit">Назначить</button>
      </form>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          run(() => post(`/api/management/leads/${lead.id}/comment`, { comment: data.get('comment') }))
          event.currentTarget.reset()
        }}
      >
        <label>
          Комментарий менеджера
          <textarea name="comment" placeholder="Что обсудили с клиентом?" rows={4} />
        </label>
        <button disabled={isPending} type="submit">Добавить комментарий</button>
      </form>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          run(() =>
            post(`/api/management/leads/${lead.id}/tasks`, {
              comment: data.get('taskComment'),
              dueAt: data.get('dueAt'),
              title: data.get('taskTitle'),
              type: data.get('taskType'),
            }),
          )
          event.currentTarget.reset()
        }}
      >
        <label>
          Новая задача
          <input name="taskTitle" placeholder="Позвонить клиенту" />
        </label>
        <label>
          Тип
          <select defaultValue="follow_up" name="taskType">
            <option value="call">Звонок</option>
            <option value="calculation">Расчёт</option>
            <option value="invoice">Счёт</option>
            <option value="follow_up">Follow-up</option>
            <option value="other">Другое</option>
          </select>
        </label>
        <label>
          Срок
          <input name="dueAt" type="datetime-local" />
        </label>
        <label>
          Комментарий
          <textarea name="taskComment" rows={3} />
        </label>
        <button disabled={isPending} type="submit">Создать задачу</button>
      </form>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          run(() => post(`/api/management/leads/${lead.id}/lost`, { refusalReason: data.get('refusalReason') }))
        }}
      >
        <label>
          Закрыть в отказ
          <textarea name="refusalReason" placeholder="Причина обязательна" rows={3} />
        </label>
        <button className="management-danger" disabled={isPending} type="submit">Закрыть в отказ</button>
      </form>
    </aside>
  )
}
