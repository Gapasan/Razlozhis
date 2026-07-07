import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { publishedProductsOrCatalogTeam } from '@/access/roles'
import { seoFields, slugField } from '@/fields/common'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: {
    singular: 'Товар',
    plural: 'Товары',
  },
  admin: {
    ...catalogAdmin,
    defaultColumns: ['title', 'status', 'basePrice', 'updatedAt'],
    group: 'Каталог',
    useAsTitle: 'title',
  },
  access: {
    ...catalogAccess,
    read: publishedProductsOrCatalogTeam,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Название',
      required: true,
    },
    slugField,
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      index: true,
      label: 'Публикация',
      options: [
        { label: 'Черновик', value: 'draft' },
        { label: 'Опубликован', value: 'published' },
        { label: 'Скрыт', value: 'hidden' },
      ],
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      label: 'Категория',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Описание',
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      label: 'Краткое описание',
      required: true,
    },
    {
      name: 'basePrice',
      type: 'number',
      label: 'Базовая цена',
      min: 0,
      required: true,
    },
    {
      name: 'oldPrice',
      type: 'number',
      label: 'Старая цена',
      min: 0,
    },
    {
      name: 'type',
      type: 'select',
      label: 'Тип кровати',
      options: [
        { label: 'Вертикальная', value: 'vertical' },
        { label: 'Горизонтальная', value: 'horizontal' },
        { label: 'С диваном', value: 'sofa' },
        { label: 'Со столом', value: 'table' },
        { label: 'Двухъярусная', value: 'bunk' },
      ],
      required: true,
    },
    {
      name: 'sleepingWidth',
      type: 'number',
      label: 'Ширина спального места, см',
      min: 60,
      required: true,
    },
    {
      name: 'availabilityStatus',
      type: 'select',
      defaultValue: 'made_to_order',
      label: 'Наличие',
      options: [
        { label: 'В наличии', value: 'in_stock' },
        { label: 'Под заказ', value: 'made_to_order' },
        { label: 'Нет в наличии', value: 'out_of_stock' },
      ],
      required: true,
    },
    {
      name: 'productionTimeDays',
      type: 'number',
      label: 'Срок изготовления, дней',
      min: 0,
      required: true,
    },
    {
      name: 'materials',
      type: 'relationship',
      hasMany: true,
      label: 'Материалы ЛДСП',
      relationTo: 'materials',
    },
    {
      name: 'fabrics',
      type: 'relationship',
      hasMany: true,
      label: 'Ткани',
      relationTo: 'fabrics',
    },
    {
      name: 'media',
      type: 'upload',
      hasMany: true,
      label: 'Фотографии',
      relationTo: 'media',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Характеристики',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Параметр',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          label: 'Значение',
          required: true,
        },
      ],
    },
    seoFields,
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([
        { field: 'basePrice', label: 'Базовая цена' },
        { field: 'status', label: 'Статус публикации' },
      ]),
    ],
  },
  versions: {
    maxPerDoc: 20,
  },
}
