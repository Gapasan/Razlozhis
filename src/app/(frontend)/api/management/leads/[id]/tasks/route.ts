import { badRequest, crmPayload, jsonBody, ok, parseId, text } from '@/app/(frontend)/api/management/_helpers'
import { createTaskForLead } from '@/services/crm/leadActions'

type Props = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Props) {
  const { id } = await params
  const leadId = parseId(id)
  if (!leadId) return badRequest('Лид не найден.', 404)

  const body = await jsonBody(request)
  const title = text(body.title)
  if (!title) return badRequest('Название задачи обязательно.')

  const payload = await crmPayload()
  const task = await createTaskForLead({ payload }, leadId, {
    comment: text(body.comment),
    dueAt: text(body.dueAt),
    priority: text(body.priority) as 'low' | 'normal' | 'high' | 'urgent',
    responsibleId: parseId(String(body.responsibleId || '')) || undefined,
    title,
    type: text(body.type) || 'follow_up',
  })

  return ok({ id: task.id })
}
