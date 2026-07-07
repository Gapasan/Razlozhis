import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { slugField } from '@/fields/common'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const Materials: CollectionConfig = {
  slug: 'materials',
  labels: {
    singular: 'Материал',
    plural: 'Материалы',
  },
  admin: {
    ...catalogAdmin,
    defaultColumns: ['name', 'code', 'priceModifier', 'isActive'],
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
      name: 'code',
      type: 'text',
      index: true,
      label: 'Код',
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
      label: 'Доступен',
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([{ field: 'priceModifier', label: 'Доплата' }]),
    ],
  },
}
