import type { CollectionConfig } from 'payload'

import {
  allowRoles,
  hideUnlessRole,
  ownerOrAdmin,
  ownerOrAdminField,
  userHasRole,
  userRoles,
} from '@/access/roles'
import { auditCriticalChanges } from '@/hooks/auditCriticalChanges'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Пользователь',
    plural: 'Пользователи',
  },
  admin: {
    group: 'Система',
    hidden: hideUnlessRole('owner', 'admin'),
    useAsTitle: 'email',
  },
  auth: true,
  access: {
    create: async ({ req }) => {
      if (req.user) return userHasRole(req.user, ['owner', 'admin'])

      const result = await req.payload.count({
        collection: 'users',
        overrideAccess: true,
        req,
      })

      return result.totalDocs === 0
    },
    delete: ownerOrAdmin,
    read: allowRoles('owner', 'admin', 'manager'),
    update: ownerOrAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Имя',
    },
    {
      name: 'role',
      type: 'select',
      access: {
        create: ownerOrAdminField,
        read: ownerOrAdminField,
        update: ownerOrAdminField,
      },
      defaultValue: 'admin',
      index: true,
      label: 'Роль',
      options: userRoles.map((role) => ({
        label:
          {
            owner: 'Собственник',
            marketer: 'Маркетолог',
            manager: 'Менеджер',
            admin: 'Администратор',
            accountant: 'Бухгалтер',
          }[role] ?? role,
        value: role,
      })),
      required: true,
      saveToJWT: true,
    },
  ],
  hooks: {
    afterChange: [
      auditCriticalChanges([{ field: 'role', label: 'Роль пользователя' }]),
    ],
  },
  timestamps: true,
}
