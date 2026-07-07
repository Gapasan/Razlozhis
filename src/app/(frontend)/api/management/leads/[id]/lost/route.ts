import { badRequest, crmPayload, jsonBody, ok, parseId, text } from '@/app/(frontend)/api/management/_helpers'
import { closeLeadAsLost } from '@/services/crm/leadActions'

type Props = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Props) {
  const { id } = await params
  const leadId = parseId(id)
  if (!leadId) return badRequest('Лид не найден.', 404)

  const body = await jsonBody(request)
  const refusalReason = text(body.refusalReason)
  if (!refusalReason) return badRequest('Причина отказа обязательна.')

  const payload = await crmPayload()
  await closeLeadAsLost({ payload }, leadId, refusalReason)
  return ok()
}
