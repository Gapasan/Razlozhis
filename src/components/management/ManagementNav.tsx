import Link from 'next/link'

const links = [
  { href: '/management', label: 'Дашборд' },
  { href: '/management/leads', label: 'Лиды' },
  { href: '/management/tasks', label: 'Задачи' },
  { href: '/admin', label: 'Payload Admin' },
  { href: '/', label: 'На сайт' },
]

export function ManagementNav() {
  return (
    <nav aria-label="Навигация управления" className="management-nav">
      {links.map((link) => (
        <Link href={link.href} key={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
