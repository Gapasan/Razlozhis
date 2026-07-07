import { badRequest, crmPayload, jsonBody, ok, parseId, text } from '@/app/(frontend)/api/management/_helpers'
import { addManagerComment } from '@/services/crm/leadActions'

type Props = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Props) {
  const { id } = await params
  const leadId = parseId(id)
  if (!leadId) return badRequest('Лид не найден.', 404)

  const body = await jsonBody(request)
  const comment = text(body.comment)
  if (!comment) return badRequest('Комментарий не может быть пустым.')

  const payload = await crmPayload()
  await addManagerComment({ payload }, leadId, comment)
  return ok()
}
