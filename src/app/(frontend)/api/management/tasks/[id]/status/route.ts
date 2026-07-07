import { badRequest, crmPayload, jsonBody, ok, parseId, text } from '@/app/(frontend)/api/management/_helpers'

const statuses = ['open', 'in_progress', 'done', 'canceled']

type Props = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Props) {
  const { id } = await params
  const taskId = parseId(id)
  if (!taskId) return badRequest('Задача не найдена.', 404)

  const body = await jsonBody(request)
  const status = text(body.status)
  if (!statuses.includes(status)) return badRequest('Некорректный статус задачи.')

  const payload = await crmPayload()
  await payload.update({
    collection: 'tasks',
    data: {
      completedAt: status === 'done' ? new Date().toISOString() : null,
      status,
    },
    id: taskId,
    overrideAccess: true,
  } as never)

  return ok()
}
