import type { CollectionConfig } from 'payload'

import { catalogAccess, catalogAdmin } from '@/access/presets'
import { seoFields, slugField } from '@/fields/common'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: 'Категория',
    plural: 'Категории',
  },
  admin: {
    ...catalogAdmin,
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Каталог',
    useAsTitle: 'title',
  },
  access: catalogAccess,
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Название',
      required: true,
    },
    slugField,
    {
      name: 'parent',
      type: 'relationship',
      label: 'Родительская категория',
      relationTo: 'categories',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Описание',
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Изображение',
      relationTo: 'media',
    },
    seoFields,
  ],
}
