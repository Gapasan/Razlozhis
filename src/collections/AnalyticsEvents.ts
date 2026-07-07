import type { CollectionConfig } from 'payload'

import { allowRoles, hideUnlessRole } from '@/access/roles'

export const AnalyticsEvents: CollectionConfig = {
  slug: 'analytics-events',
  labels: {
    singular: 'Событие аналитики',
    plural: 'События аналитики',
  },
  admin: {
    defaultColumns: ['eventName', 'path', 'sessionId', 'occurredAt'],
    group: 'Аналитика',
    hidden: hideUnlessRole('owner', 'admin', 'marketer'),
    useAsTitle: 'eventName',
  },
  access: {
    create: () => true,
    delete: allowRoles('owner', 'admin'),
    read: allowRoles('owner', 'admin', 'marketer'),
    update: () => false,
  },
  fields: [
    {
      name: 'eventName',
      type: 'text',
      index: true,
      label: 'Событие',
      required: true,
    },
    {
      name: 'sessionId',
      type: 'text',
      index: true,
      label: 'ID сессии',
    },
    {
      name: 'path',
      type: 'text',
      label: 'Страница',
    },
    {
      name: 'customer',
      type: 'relationship',
      label: 'Клиент',
      relationTo: 'customers',
    },
    {
      name: 'data',
      type: 'json',
      label: 'Данные события',
    },
    {
      name: 'occurredAt',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      index: true,
      label: 'Время события',
      required: true,
    },
  ],
}
