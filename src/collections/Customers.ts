import type { CollectionConfig } from 'payload'

import { operationsAccess, operationsAdmin } from '@/access/presets'
import { allowRoles } from '@/access/roles'

export const Customers: CollectionConfig = {
  slug: 'customers',
  labels: {
    singular: 'Клиент',
    plural: 'Клиенты',
  },
  admin: {
    ...operationsAdmin,
    defaultColumns: ['name', 'phone', 'email', 'updatedAt'],
    group: 'Продажи',
    useAsTitle: 'name',
  },
  access: {
    ...operationsAccess,
    read: allowRoles('owner', 'admin', 'manager', 'accountant'),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Имя',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      index: true,
      label: 'Телефон',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      index: true,
      label: 'Email',
    },
    {
      name: 'address',
      type: 'textarea',
      label: 'Адрес',
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Заметки',
    },
  ],
}
