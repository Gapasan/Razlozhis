import { formatStatus } from '@/lib/format'

const toneByStatus: Record<string, string> = {
  calculation: 'management-badge-blue',
  closed: 'management-badge-muted',
  consultation: 'management-badge-blue',
  delivered: 'management-badge-green',
  delivery: 'management-badge-blue',
  in_processing: 'management-badge-yellow',
  invoice_sent: 'management-badge-yellow',
  lost: 'management-badge-red',
  new: 'management-badge-green',
  paid: 'management-badge-green',
  production: 'management-badge-blue',
  ready_to_ship: 'management-badge-blue',
}

export function LeadStatusBadge({ status }: { status?: string | null }) {
  return <span className={`management-badge ${toneByStatus[status || ''] || 'management-badge-muted'}`}>{formatStatus(status)}</span>
}
