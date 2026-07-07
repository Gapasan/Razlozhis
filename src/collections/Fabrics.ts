import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { slugField } from '@/fields/common'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const Fabrics: CollectionConfig = {
  slug: 'fabrics',
  labels: {
    singular: 'Ткань',
    plural: 'Ткани',
  },
  admin: {
    ...catalogAdmin,
    defaultColumns: ['name', 'vendorCode', 'priceModifier', 'isActive'],
    group: 'Конфигуратор',
    useAsTitle: 'name',
  },
  access: catalogAccess,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Название',
      required: true,
    },
    {
      name: 'vendorCode',
      type: 'text',
      index: true,
      label: 'Артикул поставщика',
      required: true,
      unique: true,
    },
    slugField,
    {
      name: 'colorHex',
      type: 'text',
      label: 'Цвет HEX',
      required: true,
    },
    {
      name: 'collection',
      type: 'text',
      label: 'Коллекция',
    },
    {
      name: 'priceModifier',
      type: 'number',
      defaultValue: 0,
      label: 'Доплата',
      min: 0,
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Образец',
      relationTo: 'media',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Доступна',
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([{ field: 'priceModifier', label: 'Доплата' }]),
    ],
  },
}
