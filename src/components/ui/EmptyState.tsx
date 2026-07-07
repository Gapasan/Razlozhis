import { Button } from './Button'

export function EmptyState({ description, title }: { description: string; title: string }) {
  return <div className="empty-state"><span>R</span><h2>{title}</h2><p>{description}</p><Button href="/catalog">Обновить каталог</Button></div>
}
