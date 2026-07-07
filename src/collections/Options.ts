import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { slugField } from '@/fields/common'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const Options: CollectionConfig = {
  slug: 'options',
  labels: {
    singular: 'Опция',
    plural: 'Опции',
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
      name: 'description',
      type: 'textarea',
      label: 'Описание',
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
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Доступна',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'published',
      label: 'Публикация',
      options: [
        { label: 'Черновик', value: 'draft' },
        { label: 'Опубликована', value: 'published' },
      ],
      required: true,
    },
    {
      name: 'compatibleProductTypes',
      type: 'select',
      hasMany: true,
      label: 'Совместимые типы товаров',
      options: [
        { label: 'Вертикальная', value: 'vertical' },
        { label: 'Горизонтальная', value: 'horizontal' },
        { label: 'С диваном', value: 'sofa' },
        { label: 'Со столом', value: 'table' },
        { label: 'Двухъярусная', value: 'bunk' },
      ],
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([{ field: 'priceModifier', label: 'Доплата' }]),
    ],
  },
}
