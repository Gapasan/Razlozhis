import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const Packages: CollectionConfig = {
  slug: 'packages',
  labels: {
    singular: 'Комплектация',
    plural: 'Комплектации',
  },
  admin: {
    ...catalogAdmin,
    defaultColumns: ['name', 'code', 'price', 'isActive'],
    group: 'Конфигуратор',
    useAsTitle: 'name',
  },
  access: catalogAccess,
  fields: [
    {
      name: 'product',
      type: 'relationship',
      label: 'Товар',
      relationTo: 'products',
      required: true,
    },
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
    {
      name: 'description',
      type: 'textarea',
      label: 'Описание',
    },
    {
      name: 'placesCount',
      type: 'number',
      label: 'Количество мест',
      min: 1,
      required: true,
    },
    {
      name: 'length',
      type: 'number',
      label: 'Длина, см',
      min: 0,
      required: true,
    },
    {
      name: 'width',
      type: 'number',
      label: 'Ширина, см',
      min: 0,
      required: true,
    },
    {
      name: 'height',
      type: 'number',
      label: 'Высота, см',
      min: 0,
      required: true,
    },
    {
      name: 'weight',
      type: 'number',
      label: 'Вес, кг',
      min: 0,
      required: true,
    },
    {
      name: 'logisticsComment',
      type: 'textarea',
      label: 'Комментарий логиста',
    },
    {
      name: 'price',
      type: 'number',
      label: 'Цена',
      min: 0,
      required: true,
    },
    {
      name: 'includedOptions',
      type: 'relationship',
      hasMany: true,
      label: 'Включённые опции',
      relationTo: 'options',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Активна',
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([{ field: 'price', label: 'Цена комплектации' }]),
    ],
  },
}
