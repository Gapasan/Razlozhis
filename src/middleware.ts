import { NextResponse, type NextRequest } from 'next/server'

const cookieName = 'management_access'

const managementKey = () =>
  process.env.MANAGEMENT_ACCESS_KEY ||
  (process.env.NODE_ENV === 'production' ? undefined : 'local-management-key')

const hasAccess = (request: NextRequest) => {
  const key = managementKey()
  if (!key) return false
  return request.cookies.get(cookieName)?.value === key || request.nextUrl.searchParams.get('key') === key
}

export function middleware(request: NextRequest) {
  const isManagementApi = request.nextUrl.pathname.startsWith('/api/management')

  if (isManagementApi && !hasAccess(request)) {
    return NextResponse.json({ error: 'Management access key is required.' }, { status: 401 })
  }

  const response = NextResponse.next()
  const key = managementKey()
  if (key && request.nextUrl.pathname.startsWith('/management') && request.nextUrl.searchParams.get('key') === key) {
    // TODO: replace with Payload auth before production.
    response.cookies.set(cookieName, key, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    })
  }

  return response
}

export const config = {
  matcher: ['/management/:path*', '/api/management/:path*'],
}
