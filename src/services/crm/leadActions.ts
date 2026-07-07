import type { Payload } from 'payload'

import { isLeadStatus, type LeadStatus } from '@/services/crm/leadStatus'

type ActionInput = {
  payload: Payload
  req?: Parameters<Payload['update']>[0]['req']
}

const now = () => new Date().toISOString()

const normalizeId = (value: unknown) => {
  const id = Number(value)
  return Number.isInteger(id) && id > 0 ? id : null
}

export async function takeLead({ payload, req }: ActionInput, leadId: number, responsibleId?: number) {
  const date = now()
  const data: Record<string, unknown> = {
    status: 'in_processing',
    statusChangedAt: date,
    takenAt: date,
    lastContactAt: date,
  }

  if (responsibleId) {
    data.responsible = responsibleId
    data.manager = responsibleId
  }

  return payload.update({
    collection: 'leads',
    data,
    id: leadId,
    overrideAccess: true,
    req,
  } as never)
}

export async function updateLeadStatus(
  { payload, req }: ActionInput,
  leadId: number,
  status: LeadStatus,
) {
  if (!isLeadStatus(status)) throw new Error('Некорректный статус лида.')

  const data: Record<string, unknown> = {
    status,
    statusChangedAt: now(),
  }

  if (status !== 'lost') data.refusalReason = null

  return payload.update({
    collection: 'leads',
    data,
    id: leadId,
    overrideAccess: true,
    req,
  } as never)
}

export async function assignResponsible(
  { payload, req }: ActionInput,
  leadId: number,
  responsibleId: number,
) {
  const id = normalizeId(responsibleId)
  if (!id) throw new Error('Выберите ответственного.')

  return payload.update({
    collection: 'leads',
    data: { manager: id, responsible: id },
    id: leadId,
    overrideAccess: true,
    req,
  } as never)
}

export async function addManagerComment(
  { payload, req }: ActionInput,
  leadId: number,
  comment: string,
) {
  const text = comment.trim()
  if (!text) throw new Error('Комментарий не может быть пустым.')

  const lead = await payload.findByID({
    collection: 'leads',
    id: leadId,
    overrideAccess: true,
    req,
  })
  const previous =
    typeof lead.managerComment === 'string' ? lead.managerComment.trim() : ''
  const stampedComment = `[${new Date().toLocaleString('ru-RU')}] ${text}`

  return payload.update({
    collection: 'leads',
    data: {
      lastContactAt: now(),
      managerComment: previous ? `${previous}\n\n${stampedComment}` : stampedComment,
    },
    id: leadId,
    overrideAccess: true,
    req,
  } as never)
}

export async function closeLeadAsLost(
  { payload, req }: ActionInput,
  leadId: number,
  refusalReason: string,
) {
  const reason = refusalReason.trim()
  if (!reason) throw new Error('Укажите причину отказа.')

  return payload.update({
    collection: 'leads',
    data: {
      refusalReason: reason,
      status: 'lost',
      statusChangedAt: now(),
    },
    id: leadId,
    overrideAccess: true,
    req,
  } as never)
}

export async function createTaskForLead(
  { payload, req }: ActionInput,
  leadId: number,
  input: {
    comment?: string
    dueAt?: string
    priority?: 'low' | 'normal' | 'high' | 'urgent'
    responsibleId?: number
    title: string
    type?: string
  },
) {
  const title = input.title.trim()
  if (!title) throw new Error('Название задачи обязательно.')

  const data: Record<string, unknown> = {
    comment: input.comment?.trim() || undefined,
    dueAt: input.dueAt || undefined,
    dueDate: input.dueAt || undefined,
    lead: leadId,
    priority: input.priority || 'normal',
    status: 'open',
    title,
    type: input.type || 'follow_up',
  }

  if (input.responsibleId) {
    data.responsible = input.responsibleId
    data.assignee = input.responsibleId
  }

  return payload.create({
    collection: 'tasks',
    data,
    overrideAccess: true,
    req,
  } as never)
}
