import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const ProductVariants: CollectionConfig = {
  slug: 'product-variants',
  labels: {
    singular: 'Вариант товара',
    plural: 'Варианты товаров',
  },
  admin: {
    ...catalogAdmin,
    defaultColumns: ['sku', 'title', 'product', 'price', 'isActive'],
    group: 'Каталог',
    useAsTitle: 'sku',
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
      name: 'title',
      type: 'text',
      label: 'Название варианта',
      required: true,
    },
    {
      name: 'sku',
      type: 'text',
      index: true,
      label: 'Артикул',
      required: true,
      unique: true,
    },
    {
      name: 'price',
      type: 'number',
      label: 'Цена',
      min: 0,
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
      name: 'salePrice',
      type: 'number',
      label: 'Цена со скидкой',
      min: 0,
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Активен',
    },
    {
      name: 'dimensions',
      type: 'group',
      label: 'Габариты, мм',
      fields: [
        { name: 'width', type: 'number', label: 'Ширина', min: 0 },
        { name: 'height', type: 'number', label: 'Высота', min: 0 },
        { name: 'depth', type: 'number', label: 'Глубина', min: 0 },
      ],
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([
        { field: 'price', label: 'Цена' },
        { field: 'salePrice', label: 'Цена со скидкой' },
      ]),
    ],
  },
}
