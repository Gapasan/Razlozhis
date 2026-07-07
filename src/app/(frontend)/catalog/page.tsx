import type { Metadata } from 'next'
import Link from 'next/link'

import { ProductImage } from '@/components/ProductImage'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { EmptyState } from '@/components/ui/EmptyState'
import { Price } from '@/components/ui/Price'
import { Section } from '@/components/ui/Section'
import {
  availabilityLabels,
  getPublishedProducts,
  productTypeLabels,
} from '@/lib/catalog'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Каталог шкафов-кроватей — Razlozhis.ru',
  description: 'Шкафы-кровати и мебель-трансформер от производителя.',
}

export default async function CatalogPage() {
  const { docs: products } = await getPublishedProducts()

  return (
    <main className="page-shell">
      <section className="catalog-hero soft-grid-bg">
        <Container>
          <Badge variant="soft">Каталог · прямые цены производителя</Badge>
          <h1>Каталог шкафов-кроватей-трансформеров</h1>
          <p>
            Выберите основу, настройте размер и материалы. Предварительная цена
            пересчитается сразу, точную подтвердит менеджер.
          </p>
          <div className="catalog-filters" aria-label="Быстрые категории">
            {['Все модели', 'Вертикальные', 'Горизонтальные', 'С диваном', 'Со столом', 'Для студии', 'Для детской', '90×200', '120×200', '140×200', '160×200'].map((item, index) => <Badge key={item} variant={index ? 'neutral' : 'brand'}>{item}</Badge>)}
          </div>
        </Container>
      </section>

      <Section className="catalog-section">
        <Container id="catalog-grid">
          <div className="catalog-toolbar"><div><p className="eyebrow">Модели</p><h2>{products.length} решений для вашей комнаты</h2></div><span>Цена указана за базовую комплектацию</span></div>
        {products.length ? (
          <>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <Link href={`/catalog/${product.slug}`}>
                  <ProductImage media={product.media} title={product.title} />
                </Link>
                <div className="product-card-body">
                  <div className="product-meta">
                    <Badge>{productTypeLabels[product.type]}</Badge>
                    <Badge variant="neutral">{product.sleepingWidth} см</Badge>
                  </div>
                  <h2>
                    <Link href={`/catalog/${product.slug}`}>{product.title}</Link>
                  </h2>
                  <p className="product-description">{product.shortDescription}</p>
                  <Price oldPrice={product.oldPrice} value={product.basePrice} />
                  <p className="availability">
                    {availabilityLabels[product.availabilityStatus]} ·{' '}
                    {product.productionTimeDays} дней
                  </p>
                  <ul className="product-benefits"><li>Размер под комнату</li><li>Выбор материалов</li><li>Расчёт до производства</li></ul>
                  <div className="card-actions">
                    <Button href={`/catalog/${product.slug}`}>Выбрать</Button>
                    <Button href={`/catalog/${product.slug}#configurator`} variant="secondary">Собрать</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="catalog-help">
            <div><p className="eyebrow">Помощь в выборе</p><h2>Не знаете, какая модель подойдёт?</h2><p>Ответьте менеджеру на четыре вопроса — подберём 2–3 варианта под комнату, размер и бюджет.</p></div>
            <Button href="/contacts" size="lg">Помочь выбрать</Button>
          </aside>
          </>
        ) : (
          <EmptyState description="Запустите seed-команду, чтобы добавить demo-каталог." title="Товары скоро появятся" />
        )}
        </Container>
      </Section>
    </main>
  )
}
