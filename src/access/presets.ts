import type { CollectionConfig } from 'payload'

import {
  allowRoles,
  catalogEditors,
  hideUnlessRole,
  operationsTeam,
  ownerOrAdmin,
  publicAccess,
} from './roles'

type CollectionAccess = NonNullable<CollectionConfig['access']>

export const catalogAccess: CollectionAccess = {
  create: catalogEditors,
  delete: catalogEditors,
  read: publicAccess,
  update: catalogEditors,
}

export const operationsAccess: CollectionAccess = {
  create: operationsTeam,
  delete: operationsTeam,
  read: operationsTeam,
  update: operationsTeam,
}

export const adminOnlyAccess: CollectionAccess = {
  create: ownerOrAdmin,
  delete: ownerOrAdmin,
  read: ownerOrAdmin,
  update: ownerOrAdmin,
}

export const readOnlyFinanceAccess: CollectionAccess = {
  create: operationsTeam,
  delete: ownerOrAdmin,
  read: allowRoles('owner', 'admin', 'manager', 'accountant'),
  update: operationsTeam,
}

export const catalogAdmin = {
  hidden: hideUnlessRole('owner', 'admin', 'marketer'),
}

export const operationsAdmin = {
  hidden: hideUnlessRole('owner', 'admin', 'manager'),
}
