import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { CollectionConfig } from 'payload'

import { allowRoles, hideUnlessRole, ownerOrAdmin } from '@/access/roles'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const OrderDocuments: CollectionConfig = {
  slug: 'order-documents',
  labels: {
    singular: 'Документ заказа',
    plural: 'Документы заказов',
  },
  admin: {
    group: 'Продажи',
    hidden: hideUnlessRole('owner', 'admin', 'accountant'),
    useAsTitle: 'title',
  },
  access: {
    create: ownerOrAdmin,
    delete: ownerOrAdmin,
    read: allowRoles('owner', 'admin', 'manager', 'accountant'),
    update: ownerOrAdmin,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Название документа',
      required: true,
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../order-documents'),
    mimeTypes: ['application/pdf', 'image/*'],
  },
}
