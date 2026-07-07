import { cookies } from 'next/headers'

const cookieName = 'management_access'

export const managementAccessKey = () =>
  process.env.MANAGEMENT_ACCESS_KEY ||
  (process.env.NODE_ENV === 'production' ? undefined : 'local-management-key')

export async function hasManagementAccess(searchParams?: Record<string, string | string[] | undefined>) {
  const key = managementAccessKey()
  if (!key) return false

  const queryKey = searchParams?.key
  if (queryKey === key || (Array.isArray(queryKey) && queryKey.includes(key))) return true

  const cookieStore = await cookies()
  return cookieStore.get(cookieName)?.value === key
}

export function ManagementAccessGate() {
  const key = managementAccessKey()
  const isDevFallback = !process.env.MANAGEMENT_ACCESS_KEY && process.env.NODE_ENV !== 'production'

  return (
    <main className="management-page">
      <section className="management-shell">
        <div className="management-card management-access">
          <p>Razlozhis.ru CRM-light</p>
          <h1>Доступ к управлению</h1>
          <form action="/management" method="get">
            <label>
              Ключ доступа
              <input name="key" placeholder={isDevFallback ? 'local-management-key' : 'MANAGEMENT_ACCESS_KEY'} type="password" />
            </label>
            <button className="management-primary" type="submit">Войти</button>
          </form>
          {isDevFallback ? (
            <small>Dev fallback: используйте local-management-key. TODO: replace with Payload auth before production.</small>
          ) : null}
          {!key ? <small>MANAGEMENT_ACCESS_KEY не задан, доступ закрыт.</small> : null}
        </div>
      </section>
    </main>
  )
}
