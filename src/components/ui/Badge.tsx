import type { ReactNode } from 'react'

export function Badge({ children, variant = 'brand' }: { children: ReactNode; variant?: 'brand' | 'soft' | 'accent' | 'neutral' }) {
  return <span className={`ui-badge ui-badge-${variant}`}>{children}</span>
}
