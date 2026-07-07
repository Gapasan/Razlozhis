import type { CollectionConfig } from 'payload'

import { operationsAccess, operationsAdmin } from '@/access/presets'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'
import { leadStatusOptions } from '@/services/crm/leadStatus'

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: {
    singular: 'Лид',
    plural: 'Лиды',
  },
  admin: {
    ...operationsAdmin,
    defaultColumns: [
      'name',
      'phone',
      'status',
      'source',
      'productTitle',
      'preliminaryPrice',
      'responsible',
      'createdAt',
    ],
    group: 'Продажи',
    useAsTitle: 'name',
  },
  access: operationsAccess,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Контакт',
          fields: [
            { name: 'name', type: 'text', label: 'Имя', required: true },
            { name: 'phone', type: 'text', index: true, label: 'Телефон', required: true },
            { name: 'email', type: 'email', label: 'Email' },
            { name: 'city', type: 'text', label: 'Город', required: true },
            {
              name: 'source',
              type: 'select',
              defaultValue: 'website',
              label: 'Источник',
              options: [
                { label: 'Конфигуратор товара', value: 'product_configurator' },
                { label: 'Карточка товара', value: 'product_page' },
                { label: 'Сайт', value: 'website' },
                { label: 'Телефон', value: 'phone' },
                { label: 'Мессенджер', value: 'messenger' },
                { label: 'Другое', value: 'other' },
              ],
            },
          ],
        },
        {
          label: 'CRM-статус',
          fields: [
            {
              name: 'status',
              type: 'select',
              defaultValue: 'new',
              index: true,
              label: 'Статус',
              options: leadStatusOptions,
              required: true,
            },
            { name: 'refusalReason', type: 'textarea', label: 'Причина отказа' },
          ],
        },
        {
          label: 'Товар и комплектация',
          fields: [
            {
              name: 'interestedProduct',
              type: 'relationship',
              label: 'Интересующий товар',
              relationTo: 'products',
            },
            {
              name: 'product',
              type: 'relationship',
              label: 'Интересующий товар (совместимость)',
              relationTo: 'products',
              admin: { position: 'sidebar' },
            },
            { name: 'productTitle', type: 'text', label: 'Название товара' },
            { name: 'productSlug', type: 'text', label: 'Slug товара' },
            { name: 'selectedWidthLabel', type: 'text', label: 'Размер' },
            { name: 'selectedMaterialName', type: 'text', label: 'ЛДСП' },
            { name: 'selectedFabricName', type: 'text', label: 'Ткань' },
            { name: 'selectedOptionsText', type: 'textarea', label: 'Опции' },
            {
              name: 'configurationSummary',
              type: 'textarea',
              label: 'Комплектация понятным текстом',
              admin: { rows: 4 },
            },
          ],
        },
        {
          label: 'Цена',
          fields: [
            {
              name: 'preliminaryPrice',
              type: 'number',
              label: 'Предварительная цена',
              min: 0,
            },
          ],
        },
        {
          label: 'Комментарии',
          fields: [
            { name: 'clientComment', type: 'textarea', label: 'Комментарий клиента' },
            { name: 'managerComment', type: 'textarea', label: 'Комментарий менеджера' },
            {
              name: 'comment',
              type: 'textarea',
              label: 'Комментарий (совместимость)',
              admin: { position: 'sidebar' },
            },
          ],
        },
        {
          label: 'Ответственный и даты',
          fields: [
            {
              name: 'responsible',
              type: 'relationship',
              label: 'Ответственный',
              relationTo: 'users',
            },
            {
              name: 'manager',
              type: 'relationship',
              label: 'Ответственный (совместимость)',
              relationTo: 'users',
              admin: { position: 'sidebar' },
            },
            { name: 'takenAt', type: 'date', label: 'Взят в работу' },
            { name: 'lastContactAt', type: 'date', label: 'Последний контакт' },
            { name: 'statusChangedAt', type: 'date', label: 'Статус изменён' },
          ],
        },
        {
          label: 'Технические данные',
          fields: [
            {
              name: 'configuration',
              type: 'json',
              label: 'Configuration JSON',
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [auditCriticalChanges([{ field: 'status', label: 'Статус лида' }])],
  },
}
