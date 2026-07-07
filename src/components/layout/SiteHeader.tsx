import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link aria-label="Razlozhis.ru — главная" className="brand-logo" href="/">
          <Image alt="Мебель Разложись!" height={133} priority src="/brand/head-logo.png" width={169} />
        </Link>
        <nav aria-label="Основная навигация">
          <Link href="/catalog">Каталог</Link>
          <Link href="/catalog#catalog-grid">Конструктор</Link>
          <Link href="/production">Производство</Link>
          <Link href="/projects">Наши работы</Link>
          <Link href="/delivery-payment">Доставка</Link>
          <Link href="/contacts">Контакты</Link>
        </nav>
        <Button className="header-cta" href="/catalog#catalog-grid" size="sm">Рассчитать проект</Button>
      </Container>
    </header>
  )
}
