export function StatCard({ label, value }: { label: string; value: string }) {
  return <div className="stat-card"><strong>{value}</strong><span>{label}</span></div>
}
