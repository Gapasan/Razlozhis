import { badRequest, crmPayload, jsonBody, ok, parseId } from '@/app/(frontend)/api/management/_helpers'
import { assignResponsible } from '@/services/crm/leadActions'

type Props = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Props) {
  const { id } = await params
  const leadId = parseId(id)
  if (!leadId) return badRequest('Лид не найден.', 404)

  const body = await jsonBody(request)
  const responsibleId = parseId(String(body.responsibleId || ''))
  if (!responsibleId) return badRequest('Выберите ответственного.')

  const payload = await crmPayload()
  await assignResponsible({ payload }, leadId, responsibleId)
  return ok()
}
