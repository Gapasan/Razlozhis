import type { CollectionAfterChangeHook, JsonObject, PayloadRequest } from 'payload'

export type TrackedField = {
  field: string
  label: string
}

type UnknownDocument = Record<string, unknown> & {
  id?: number | string
}

const normalizeValue = (value: unknown): unknown => {
  if (value instanceof Date) return value.toISOString()
  return value
}

const valuesAreEqual = (left: unknown, right: unknown): boolean =>
  JSON.stringify(normalizeValue(left)) === JSON.stringify(normalizeValue(right))

const serializeForJSONField = (value: unknown): JsonObject => ({
  value: normalizeValue(value) as never,
})

const getRequestMetadata = (req: PayloadRequest) => {
  const forwardedFor = req.headers.get('x-forwarded-for')

  return {
    ipAddress: forwardedFor?.split(',')[0]?.trim() || null,
    userAgent: req.headers.get('user-agent') || null,
  }
}

export const auditCriticalChanges =
  (trackedFields: TrackedField[]): CollectionAfterChangeHook =>
  async ({ collection, doc, operation, previousDoc, req }) => {
    if (operation !== 'update' || !previousDoc) return doc

    const current = doc as UnknownDocument
    const previous = previousDoc as UnknownDocument
    const changedBy = req.user?.id
    const requestMetadata = getRequestMetadata(req)

    for (const tracked of trackedFields) {
      const oldValue = previous[tracked.field]
      const newValue = current[tracked.field]

      if (valuesAreEqual(oldValue, newValue)) continue

      await req.payload.create({
        collection: 'audit-logs',
        data: {
          action: 'critical_field_changed',
          changedBy: changedBy ?? null,
          entityId: String(current.id ?? ''),
          entityType: collection.slug,
          field: tracked.field,
          fieldLabel: tracked.label,
          newValue: serializeForJSONField(newValue),
          oldValue: serializeForJSONField(oldValue),
          ...requestMetadata,
        },
        overrideAccess: true,
        req,
      })
    }

    return doc
  }
