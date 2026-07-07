import type { CollectionConfig } from 'payload'

import { readOnlyFinanceAccess } from '@/access/presets'
import {
  allowFieldRoles,
  hideUnlessRole,
  ownerOrAdminField,
} from '@/access/roles'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

const orderFieldRead = allowFieldRoles(
  'owner',
  'admin',
  'manager',
  'accountant',
)

export const Orders: CollectionConfig = {
  slug: 'orders',
  labels: {
    singular: 'Заказ',
    plural: 'Заказы',
  },
  admin: {
    defaultColumns: [
      'number',
      'customer',
      'status',
      'totalAmount',
      'paymentStatus',
      'createdAt',
    ],
    group: 'Продажи',
    hidden: hideUnlessRole('owner', 'admin', 'manager', 'accountant'),
    useAsTitle: 'number',
  },
  access: readOnlyFinanceAccess,
  fields: [
    {
      name: 'number',
      type: 'text',
      index: true,
      label: 'Номер заказа',
      required: true,
      unique: true,
    },
    {
      name: 'customer',
      type: 'relationship',
      label: 'Клиент',
      relationTo: 'customers',
      required: true,
    },
    {
      name: 'lead',
      type: 'relationship',
      label: 'Исходный лид',
      relationTo: 'leads',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      index: true,
      label: 'Статус',
      options: [
        { label: 'Новый', value: 'new' },
        { label: 'Подтверждён', value: 'confirmed' },
        { label: 'В производстве', value: 'production' },
        { label: 'Готов', value: 'ready' },
        { label: 'Передан в доставку', value: 'shipped' },
        { label: 'Завершён', value: 'completed' },
        { label: 'Отменён', value: 'cancelled' },
      ],
      required: true,
    },
    {
      name: 'items',
      type: 'array',
      access: {
        read: orderFieldRead,
      },
      label: 'Состав заказа',
      minRows: 1,
      fields: [
        {
          name: 'product',
          type: 'relationship',
          label: 'Товар',
          relationTo: 'products',
          required: true,
        },
        {
          name: 'variant',
          type: 'relationship',
          label: 'Вариант',
          relationTo: 'product-variants',
        },
        {
          name: 'quantity',
          type: 'number',
          defaultValue: 1,
          label: 'Количество',
          min: 1,
          required: true,
        },
        {
          name: 'unitPrice',
          type: 'number',
          access: {
            read: orderFieldRead,
            update: ownerOrAdminField,
          },
          label: 'Цена за единицу',
          min: 0,
          required: true,
        },
      ],
    },
    {
      name: 'totalAmount',
      type: 'number',
      access: {
        read: orderFieldRead,
        update: ownerOrAdminField,
      },
      label: 'Сумма заказа',
      min: 0,
      required: true,
    },
    {
      name: 'paidAmount',
      type: 'number',
      access: {
        read: orderFieldRead,
        update: ownerOrAdminField,
      },
      defaultValue: 0,
      label: 'Оплачено',
      min: 0,
      required: true,
    },
    {
      name: 'paymentStatus',
      type: 'select',
      access: {
        read: orderFieldRead,
        update: ownerOrAdminField,
      },
      defaultValue: 'unpaid',
      label: 'Статус оплаты',
      options: [
        { label: 'Не оплачен', value: 'unpaid' },
        { label: 'Частично оплачен', value: 'partial' },
        { label: 'Оплачен', value: 'paid' },
        { label: 'Возврат', value: 'refunded' },
      ],
      required: true,
    },
    {
      name: 'documents',
      type: 'upload',
      access: {
        read: orderFieldRead,
        update: ownerOrAdminField,
      },
      hasMany: true,
      label: 'Документы',
      relationTo: 'order-documents',
    },
    {
      name: 'manager',
      type: 'relationship',
      label: 'Ответственный',
      relationTo: 'users',
    },
    {
      name: 'comment',
      type: 'textarea',
      label: 'Комментарий',
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([{ field: 'status', label: 'Статус заказа' }]),
    ],
  },
}
