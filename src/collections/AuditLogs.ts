import type { CollectionConfig } from 'payload'

import { hideUnlessRole, ownerOrAdmin } from '@/access/roles'

export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  labels: {
    singular: 'Запись аудита',
    plural: 'Журнал аудита',
  },
  admin: {
    defaultColumns: [
      'entityType',
      'entityId',
      'fieldLabel',
      'changedBy',
      'createdAt',
    ],
    group: 'Система',
    hidden: hideUnlessRole('owner', 'admin'),
    useAsTitle: 'fieldLabel',
  },
  access: {
    create: () => false,
    delete: () => false,
    read: ownerOrAdmin,
    update: () => false,
  },
  fields: [
    {
      name: 'action',
      type: 'select',
      label: 'Действие',
      options: [
        {
          label: 'Изменение критичного поля',
          value: 'critical_field_changed',
        },
      ],
      required: true,
    },
    {
      name: 'entityType',
      type: 'text',
      index: true,
      label: 'Коллекция',
      required: true,
    },
    {
      name: 'entityId',
      type: 'text',
      index: true,
      label: 'ID записи',
      required: true,
    },
    {
      name: 'field',
      type: 'text',
      label: 'Поле',
      required: true,
    },
    {
      name: 'fieldLabel',
      type: 'text',
      label: 'Название поля',
      required: true,
    },
    {
      name: 'oldValue',
      type: 'json',
      label: 'Было',
    },
    {
      name: 'newValue',
      type: 'json',
      label: 'Стало',
    },
    {
      name: 'changedBy',
      type: 'relationship',
      label: 'Кто изменил',
      relationTo: 'users',
    },
    {
      name: 'ipAddress',
      type: 'text',
      label: 'IP-адрес',
    },
    {
      name: 'userAgent',
      type: 'textarea',
      label: 'User-Agent',
    },
  ],
  timestamps: true,
}
