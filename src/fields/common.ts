import type { Field } from 'payload'

export const slugField: Field = {
  name: 'slug',
  type: 'text',
  index: true,
  label: 'Slug',
  required: true,
  unique: true,
}

export const seoFields: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Meta title',
      maxLength: 70,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Meta description',
      maxLength: 170,
    },
    {
      name: 'keywords',
      type: 'text',
      label: 'Ключевые слова',
    },
  ],
}
