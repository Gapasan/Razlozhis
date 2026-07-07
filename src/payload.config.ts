import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import {
  AnalyticsEvents,
  AuditLogs,
  Categories,
  Customers,
  Fabrics,
  IntegrationLogs,
  Leads,
  Materials,
  Media,
  Options,
  OrderDocuments,
  Orders,
  Packages,
  Products,
  ProductVariants,
  Tasks,
  Users,
} from '@/collections'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseURI =
  process.env.DATABASE_URI ??
  'postgresql://razlozhis:razlozhis@localhost:5432/razlozhis'

const payloadSecret =
  process.env.PAYLOAD_SECRET ??
  (process.env.NODE_ENV === 'production'
    ? ''
    : 'local-development-secret-change-before-production')

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '— Razlozhis.ru',
    },
    user: Users.slug,
  },
  collections: [
    Users,
    Media,
    Categories,
    Products,
    ProductVariants,
    Materials,
    Fabrics,
    Options,
    Packages,
    Leads,
    Customers,
    OrderDocuments,
    Orders,
    Tasks,
    AuditLogs,
    AnalyticsEvents,
    IntegrationLogs,
  ],
  db: postgresAdapter({
    pool: {
      connectionString: databaseURI,
    },
  }),
  editor: lexicalEditor(),
  secret: payloadSecret,
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
