import Image from 'next/image'
import Link from 'next/link'

import { ProductImage } from '@/components/ProductImage'
import { QuickLeadForm } from '@/components/QuickLeadForm'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Price } from '@/components/ui/Price'
import { Section } from '@/components/ui/Section'
import { getPublishedProducts, productTypeLabels } from '@/lib/catalog'

export const dynamic = 'force-dynamic'

const scenarios = [
  ['Студия до 20 м²', 'Освободить единственную комнату днём'],
  ['Детская', 'Оставить место для игр и занятий'],
  ['Комната подростка', 'Совместить сон, хранение и рабочую зону'],
  ['Спальня', 'Спрятать полноценное спальное место'],
  ['Гостиная с диваном', 'Объединить гостиную и спальню'],
  ['Рабочее место', 'Совместить кабинет и гостевую'],
  ['Двухъярусная', 'Разместить два спальных места компактно'],
  ['Под заказ', 'Учесть нестандартную планировку'],
]
const production = ['Металлокаркас', 'Механизм', 'Ортопедическое основание', 'Корпус из ЛДСП', 'Фасады и материалы', 'Мягкие элементы', 'Контроль сборки', 'Упаковка и доставка']
const fears = [
  ['Не упадёт ли кровать?', 'Конструкцию подбираем под основание и проверяем до эксплуатации.'],
  ['Как крепится к стене?', 'Способ монтажа определяем после проверки стены и модели.'],
  ['Выдержит каждый день?', 'Механизм балансируется под вес конкретного спального места.'],
  ['Как понять, влезет ли?', 'Проверяем габариты, зону раскрытия и проходы до производства.'],
  ['Почему цена не финальная?', 'Менеджер проверяет комплектацию, помещение и город доставки.'],
  ['Как доставляют?', 'Маркируем и защищаем каждое место, заранее считаем логистику.'],
]

export default async function HomePage() {
  const { docs: products } = await getPublishedProducts()

  return (
    <main className="page-shell home-v2">
      <section className="cinematic-hero">
        <Image alt="" className="cinematic-hero-image" fill priority sizes="100vw" src="/images/v2/hero-interior.png" />
        <div className="cinematic-overlay" />
        <Container className="cinematic-grid">
          <div className="hero-copy">
            <Badge variant="soft">Мебель-трансформер · своё производство</Badge>
            <h1>Шкаф-кровати, которые освобождают комнату</h1>
            <p>Производим под размер помещения: подберём модель, материалы и рассчитаем комплектацию перед изготовлением.</p>
            <div className="hero-actions">
              <Button href="/catalog#catalog-grid" size="lg">Собрать комплектацию</Button>
              <Button href="/catalog" size="lg" variant="light">Смотреть каталог</Button>
              <Button href="#final-cta" size="lg" variant="ghost">Получить расчёт ↘</Button>
            </div>
          </div>
          <div className="hero-route-card">
            <span>Быстрый выбор</span><h2>Какая у вас комната?</h2>
            {['Студия', 'Детская', 'Спальня', 'Гостиная с диваном'].map((item, index) => <Link href="/catalog" key={item}><i>0{index + 1}</i>{item}<b>↗</b></Link>)}
            <small>Днём — свободная комната.<br />Ночью — полноценная кровать.</small>
          </div>
        </Container>
        <Container className="cinematic-trust">{['Производитель полного цикла', 'Предварительная цена сразу', 'Доставка по РФ', 'Подбор под размеры комнаты'].map((item, index) => <span key={item}><i>0{index + 1}</i>{item}</span>)}</Container>
      </section>

      <Section className="scenario-dark">
        <Container>
          <div className="section-heading"><div><p className="eyebrow">Навигация по задачам</p><h2>Подберите решение под вашу комнату</h2></div><p>Начните не с артикула, а с того, как вы хотите использовать пространство.</p></div>
          <div className="scenario-card-grid">{scenarios.map(([title, text], index) => (
            <Link className={`scenario-card scenario-photo scenario-photo-${(index % 3) + 1}`} href="/catalog" key={title}>
              <span className="scenario-number">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p><strong>Подобрать модель ↗</strong>
            </Link>
          ))}</div>
        </Container>
      </Section>

      <Section className="editorial-split">
        <Container className="space-layout">
          <div className="editorial-copy"><span className="display-index">01</span><p className="eyebrow">Комната работает дважды</p><h2>Кровать не должна занимать всю жизнь комнаты</h2><p>Одно движение меняет сценарий пространства: полноценный сон ночью, свободная площадь для жизни днём.</p><Button href="/catalog" variant="secondary">Посмотреть модели</Button></div>
          <div className="photo-comparison">
            <article><Image alt="Шкаф-кровать сложена — комната свободна" fill sizes="(max-width: 800px) 100vw, 36vw" src="/images/v2/child-room-closed.png" /><span>Днём</span><strong>Свободная комната</strong></article>
            <article><Image alt="Шкаф-кровать разложена для сна" fill sizes="(max-width: 800px) 100vw, 36vw" src="/images/v2/studio-open-bed.png" /><span>Ночью</span><strong>Полноценная кровать</strong></article>
          </div>
        </Container>
      </Section>

      <Section className="production-section" id="production">
        <Container className="production-layout">
          <div><span className="display-index">02</span><p className="eyebrow">Сделано нами</p><h2>Отвечаем за всю конструкцию, а не за одну деталь</h2><p>Ключевые узлы, комплектация и проверка качества находятся в одном производственном цикле.</p><Button href="/production" variant="light">Как устроено производство</Button></div>
          <ol className="production-list">{production.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong><b>↗</b></li>)}</ol>
        </Container>
      </Section>

      <Section className="popular-v2">
        <Container>
          <div className="section-heading"><div><p className="eyebrow">Выбор клиентов</p><h2>Популярные модели шкаф-кроватей</h2></div><Button href="/catalog" variant="ghost">Весь каталог →</Button></div>
          <div className="product-grid home-products">{products.slice(0, 3).map((product) => (
            <article className="product-card" key={product.id}>
              <Link href={`/catalog/${product.slug}`}><ProductImage media={product.media} title={product.title} /></Link>
              <div className="product-card-body"><div className="product-meta"><Badge>{productTypeLabels[product.type]}</Badge><Badge variant="neutral">{product.sleepingWidth} × 200</Badge></div><h3><Link href={`/catalog/${product.slug}`}>{product.title}</Link></h3><p className="product-card-note">Под размер комнаты · выбор материалов</p><Price oldPrice={product.oldPrice} value={product.basePrice} /><div className="card-actions"><Button href={`/catalog/${product.slug}#configurator`}>Собрать</Button><Button href={`/catalog/${product.slug}`} variant="secondary">Подробнее</Button></div></div>
            </article>
          ))}</div>
        </Container>
      </Section>

      <Section className="config-showcase">
        <Container className="config-showcase-shell">
          <div className="config-phone"><div className="phone-top" /><Image alt="Интерьер со шкафом-кроватью" fill sizes="340px" src="/images/v2/studio-open-bed.png" /><div className="phone-price"><small>Предварительная цена</small><strong>от 119 000 ₽</strong></div></div>
          <div className="config-showcase-copy"><span className="display-index">03</span><p className="eyebrow">Главная фишка</p><h2>Соберите комплектацию и сразу увидите цену</h2><p>Размер, ЛДСП, ткань и опции — в одном понятном сценарии. Менеджер получит ваш выбор и проверит расчёт.</p><div className="config-steps">{['Размер спального места', 'Цвет корпуса и фасадов', 'Ткань и мягкие элементы', 'Опции и точный запрос'].map((item, index) => <span key={item}><b>0{index + 1}</b>{item}</span>)}</div><Button href="/catalog" size="lg">Начать сборку</Button><small>Цена предварительная — итог подтвердит менеджер после проверки комплектации и доставки.</small></div>
        </Container>
      </Section>

      <Section className="trust-home-section">
        <Container>
          <div className="section-heading"><div><p className="eyebrow">Без скрытых вопросов</p><h2>Что важно знать перед покупкой</h2></div><p>Параметры проекта и условия проверяются до производства.</p></div>
          <div className="fear-grid">{fears.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><Link href="/faq">Подробнее ↗</Link></article>)}</div>
        </Container>
      </Section>

      <Section className="projects-preview">
        <Container>
          <div className="section-heading"><div><p className="eyebrow">Реальные сценарии</p><h2>Как мебель выглядит в квартирах</h2></div><Button href="/projects" variant="ghost">Все проекты →</Button></div>
          <div className="case-mosaic">
            <Link className="case-large" href="/projects"><Image alt="Шкаф-кровать в студии" fill sizes="(max-width: 700px) 100vw, 60vw" src="/images/v2/studio-open-bed.png" /><span>Москва · студия 18 м²</span><strong>Полноценная спальня в одной комнате</strong></Link>
            <Link href="/projects"><Image alt="Шкаф-кровать в детской" fill sizes="(max-width: 700px) 100vw, 32vw" src="/images/v2/child-room-closed.png" /><span>Казань · детская</span><strong>Рабочее место и свободный пол</strong></Link>
            <Link href="/projects"><Image alt="Сложенная шкаф-кровать в интерьере" fill sizes="(max-width: 700px) 100vw, 32vw" src="/images/v2/hero-interior.png" /><span>Самара · гостиная</span><strong>Тихий интерьер без ощущения спальни</strong></Link>
          </div>
        </Container>
      </Section>

      <Section className="reviews-section">
        <Container>
          <div className="section-heading"><div><p className="eyebrow">Нас рекомендуют</p><h2>Выбирают, когда важны надёжность и точный размер</h2></div><p>Отзывы после ежедневного использования, доставки и монтажа.</p></div>
          <div className="reviews-grid">{[
            ['Анна, Москва', '«Студия наконец перестала выглядеть как спальня. Днём принимаем гостей, а кровать складывается без усилий.»'],
            ['Илья, Самара', '«До заказа всё разложили по размерам и цене. Менеджер сразу увидел комплектацию из конструктора.»'],
            ['Мария, Казань', '«Сделали детскую со столом и полноценной кроватью. Стало заметно просторнее, механизм понятный.»'],
          ].map(([name, text]) => <blockquote key={name}><div>★★★★★</div><p>{text}</p><footer>{name}</footer></blockquote>)}</div>
        </Container>
      </Section>

      <Section className="home-faq-section">
        <Container className="faq-section home-faq"><div><p className="eyebrow">Коротко о важном</p><h2>Вопросы перед выбором</h2><Button href="/faq" variant="secondary">Все ответы</Button></div><div className="faq-list"><details open><summary>Цена на сайте окончательная?</summary><p>Это предварительный расчёт. Менеджер проверит комплектацию, размеры и доставку.</p></details><details><summary>Нужно ли крепить шкаф-кровать к стене?</summary><p>Способ монтажа зависит от модели и основания.</p></details><details><summary>Можно выбрать цвет и ткань?</summary><p>Да, подходящие материалы и опции доступны в конфигураторе.</p></details></div></Container>
      </Section>

      <Section className="final-cta-section" id="final-cta">
        <Container className="final-lead-card">
          <div><p className="eyebrow">Начнём с вашей комнаты</p><h2>Поможем понять, какая модель подойдёт</h2><p>Менеджер проверит задачу и поможет с первым расчётом.</p><div className="cta-trust-list"><span>✓ Без обязательной оплаты</span><span>✓ Подберём размер</span><span>✓ Объясним доставку</span><span>✓ Отправим предварительный расчёт</span></div></div>
          {products[0] ? <QuickLeadForm productId={products[0].id} /> : <Button href="/catalog" size="lg">Выбрать модель</Button>}
        </Container>
      </Section>
    </main>
  )
}
