import type { CollectionConfig } from 'payload'

import { operationsAccess, operationsAdmin } from '@/access/presets'

export const taskStatusOptions = [
  { label: 'Открыта', value: 'open' },
  { label: 'В работе', value: 'in_progress' },
  { label: 'Готово', value: 'done' },
  { label: 'Отменена', value: 'canceled' },
]

export const taskTypeOptions = [
  { label: 'Звонок', value: 'call' },
  { label: 'Расчёт', value: 'calculation' },
  { label: 'Счёт', value: 'invoice' },
  { label: 'Follow-up', value: 'follow_up' },
  { label: 'Проверка производства', value: 'production_check' },
  { label: 'Проверка доставки', value: 'delivery_check' },
  { label: 'Другое', value: 'other' },
]

export const Tasks: CollectionConfig = {
  slug: 'tasks',
  labels: {
    singular: 'Задача',
    plural: 'Задачи',
  },
  admin: {
    ...operationsAdmin,
    defaultColumns: ['title', 'type', 'status', 'responsible', 'dueAt', 'priority'],
    group: 'Продажи',
    useAsTitle: 'title',
  },
  access: operationsAccess,
  fields: [
    { name: 'title', type: 'text', label: 'Название', required: true },
    {
      name: 'type',
      type: 'select',
      defaultValue: 'other',
      label: 'Тип',
      options: taskTypeOptions,
      required: true,
    },
    {
      name: 'lead',
      type: 'relationship',
      label: 'Лид',
      relationTo: 'leads',
    },
    {
      name: 'order',
      type: 'relationship',
      label: 'Заказ',
      relationTo: 'orders',
    },
    {
      name: 'responsible',
      type: 'relationship',
      label: 'Ответственный',
      relationTo: 'users',
    },
    {
      name: 'assignee',
      type: 'relationship',
      label: 'Исполнитель (совместимость)',
      relationTo: 'users',
      admin: { position: 'sidebar' },
    },
    { name: 'dueAt', type: 'date', label: 'Срок' },
    { name: 'dueDate', type: 'date', label: 'Срок (совместимость)', admin: { position: 'sidebar' } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'open',
      index: true,
      label: 'Статус',
      options: taskStatusOptions,
      required: true,
    },
    {
      name: 'priority',
      type: 'select',
      defaultValue: 'normal',
      label: 'Приоритет',
      options: [
        { label: 'Низкий', value: 'low' },
        { label: 'Обычный', value: 'normal' },
        { label: 'Высокий', value: 'high' },
        { label: 'Срочный', value: 'urgent' },
      ],
      required: true,
    },
    { name: 'comment', type: 'textarea', label: 'Комментарий' },
    { name: 'description', type: 'textarea', label: 'Описание (совместимость)', admin: { position: 'sidebar' } },
    { name: 'completedAt', type: 'date', label: 'Завершена' },
  ],
}
