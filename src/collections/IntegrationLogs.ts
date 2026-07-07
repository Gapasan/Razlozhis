import type { CollectionConfig } from 'payload'

import { adminOnlyAccess } from '@/access/presets'
import { hideUnlessRole } from '@/access/roles'

export const IntegrationLogs: CollectionConfig = {
  slug: 'integration-logs',
  labels: {
    singular: 'Лог интеграции',
    plural: 'Логи интеграций',
  },
  admin: {
    defaultColumns: ['system', 'event', 'status', 'occurredAt'],
    group: 'Система',
    hidden: hideUnlessRole('owner', 'admin'),
    useAsTitle: 'event',
  },
  access: adminOnlyAccess,
  fields: [
    {
      name: 'system',
      type: 'text',
      index: true,
      label: 'Система',
      required: true,
    },
    {
      name: 'direction',
      type: 'select',
      label: 'Направление',
      options: [
        { label: 'Входящее', value: 'incoming' },
        { label: 'Исходящее', value: 'outgoing' },
      ],
      required: true,
    },
    {
      name: 'event',
      type: 'text',
      label: 'Событие',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      index: true,
      label: 'Статус',
      options: [
        { label: 'Успешно', value: 'success' },
        { label: 'Ошибка', value: 'error' },
      ],
      required: true,
    },
    {
      name: 'request',
      type: 'json',
      label: 'Запрос',
    },
    {
      name: 'response',
      type: 'json',
      label: 'Ответ',
    },
    {
      name: 'error',
      type: 'textarea',
      label: 'Ошибка',
    },
    {
      name: 'occurredAt',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      index: true,
      label: 'Время',
      required: true,
    },
  ],
}
