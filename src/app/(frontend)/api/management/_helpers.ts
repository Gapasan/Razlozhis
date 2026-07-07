import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'

export const parseId = (id: string) => {
  const parsed = Number(id)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null
}

export const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export async function crmPayload() {
  return getPayload({ config })
}

export function badRequest(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

export function ok(data: Record<string, unknown> = {}) {
  return NextResponse.json({ success: true, ...data })
}

export async function jsonBody(request: Request) {
  return request.json().catch(() => ({})) as Promise<Record<string, unknown>>
}
