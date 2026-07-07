import { badRequest, crmPayload, ok, parseId } from '@/app/(frontend)/api/management/_helpers'
import { takeLead } from '@/services/crm/leadActions'

type Props = { params: Promise<{ id: string }> }

export async function POST(_request: Request, { params }: Props) {
  const { id } = await params
  const leadId = parseId(id)
  if (!leadId) return badRequest('Лид не найден.', 404)

  const payload = await crmPayload()
  await takeLead({ payload }, leadId)
  return ok()
}
