import type { ReactNode } from 'react'

export function MetricCard({
  hint,
  label,
  value,
}: {
  hint?: string
  label: string
  value: ReactNode
}) {
  return (
    <div className="management-metric">
      <span>{label}</span>
      <strong>{value}</strong>
      {hint ? <small>{hint}</small> : null}
    </div>
  )
}
