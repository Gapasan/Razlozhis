import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/ui/Container'

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contacts">
      <Container className="footer-grid">
        <div>
          <Image alt="Мебель Разложись!" height={133} src="/brand/head-logo.png" width={169} />
          <p>Мебель-трансформер от производителя. Больше пространства для жизни.</p>
        </div>
        <div><strong>Выбрать</strong><Link href="/catalog">Каталог</Link><Link href="/catalog#catalog-grid">Конструктор</Link></div>
        <div><strong>Компания</strong><Link href="/production">Производство</Link><Link href="/projects">Наши работы</Link><Link href="/faq">Вопросы</Link></div>
        <div><strong>Покупателям</strong><Link href="/delivery-payment">Доставка и оплата</Link><Link href="/contacts">Контакты</Link><span>Доставка по РФ</span></div>
      </Container>
      <Container className="footer-bottom">© 2026 Razlozhis.ru · Предварительная стоимость не является публичной офертой</Container>
    </footer>
  )
}
