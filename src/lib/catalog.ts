import config from '@payload-config'
import { getPayload } from 'payload'

export { formatPrice } from './format'

export const productTypeLabels = {
  bunk: 'Двухъярусная',
  horizontal: 'Горизонтальная',
  sofa: 'С диваном',
  table: 'Со столом',
  vertical: 'Вертикальная',
} as const

export const availabilityLabels = {
  in_stock: 'В наличии',
  made_to_order: 'Под заказ',
  out_of_stock: 'Нет в наличии',
} as const

export const getPublishedProducts = async () => {
  const payload = await getPayload({ config })
  return payload.find({
    collection: 'products',
    depth: 2,
    limit: 100,
    sort: 'basePrice',
    where: { status: { equals: 'published' } },
  })
}

export const getProductBySlug = async (slug: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'products',
    depth: 2,
    limit: 1,
    where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
  })
  return result.docs[0] ?? null
}

export const richTextToPlainText = (value: unknown): string => {
  if (!value || typeof value !== 'object') return ''
  const node = value as { text?: string; children?: unknown[]; root?: unknown }
  if (typeof node.text === 'string') return node.text
  if (node.root) return richTextToPlainText(node.root)
  return node.children?.map(richTextToPlainText).filter(Boolean).join(' ') ?? ''
}
