import { badRequest, crmPayload, jsonBody, ok, parseId, text } from '@/app/(frontend)/api/management/_helpers'
import { updateLeadStatus } from '@/services/crm/leadActions'
import { isLeadStatus } from '@/services/crm/leadStatus'

type Props = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Props) {
  const { id } = await params
  const leadId = parseId(id)
  if (!leadId) return badRequest('Лид не найден.', 404)

  const body = await jsonBody(request)
  const status = text(body.status)
  if (!isLeadStatus(status)) return badRequest('Некорректный статус лида.')

  const payload = await crmPayload()
  await updateLeadStatus({ payload }, leadId, status)
  return ok()
}
