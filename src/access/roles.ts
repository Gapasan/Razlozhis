import type { Access, FieldAccess } from 'payload'

export const userRoles = [
  'owner',
  'marketer',
  'manager',
  'admin',
  'accountant',
] as const

export type UserRole = (typeof userRoles)[number]

type RoleUser = {
  role?: UserRole | null
}

export const getUserRole = (user: unknown): UserRole | undefined =>
  (user as RoleUser | null)?.role ?? undefined

export const userHasRole = (
  user: unknown,
  allowedRoles: readonly UserRole[],
): boolean => {
  const role = getUserRole(user)
  return Boolean(role && allowedRoles.includes(role))
}

export const allowRoles =
  (...allowedRoles: UserRole[]): Access =>
  ({ req }) =>
    userHasRole(req.user, allowedRoles)

export const allowFieldRoles =
  (...allowedRoles: UserRole[]): FieldAccess =>
  ({ req }) =>
    userHasRole(req.user, allowedRoles)

export const ownerOrAdmin = allowRoles('owner', 'admin')
export const ownerOrAdminField = allowFieldRoles('owner', 'admin')

export const catalogEditors = allowRoles('owner', 'admin', 'marketer')
export const operationsTeam = allowRoles('owner', 'admin', 'manager')
export const financeReaders = allowFieldRoles(
  'owner',
  'admin',
  'manager',
  'accountant',
)

export const authenticated: Access = ({ req }) => Boolean(req.user)
export const publicAccess: Access = () => true

export const publishedProductsOrCatalogTeam: Access = ({ req }) => {
  if (userHasRole(req.user, ['owner', 'admin', 'marketer'])) return true

  return {
    status: {
      equals: 'published',
    },
  }
}

export const hideUnlessRole =
  (...allowedRoles: UserRole[]) =>
  ({ user }: { user?: unknown }) =>
    !userHasRole(user, allowedRoles)
