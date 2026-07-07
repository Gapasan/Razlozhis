import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { ConfiguratorLite } from '@/components/ConfiguratorLite'
import { ProductImage } from '@/components/ProductImage'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import {
  availabilityLabels,
  formatPrice,
  getProductBySlug,
  productTypeLabels,
  richTextToPlainText,
} from '@/lib/catalog'
import type { Fabric, Material, Option, ProductVariant } from '@/payload-types'

export const dynamic = 'force-dynamic'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return {}

  return {
    title: product.seo?.title || product.title,
    description: product.seo?.description || product.shortDescription,
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const payload = await getPayload({ config })
  const { docs: packages } = await payload.find({
    collection: 'packages',
    depth: 1,
    limit: 20,
    where: { and: [{ product: { equals: product.id } }, { isActive: { equals: true } }] },
  })
  const { docs: variantDocs } = await payload.find({
    collection: 'product-variants',
    depth: 0,
    limit: 20,
    sort: 'sleepingWidth',
    where: { and: [{ product: { equals: product.id } }, { isActive: { equals: true } }] },
  })
  const { docs: optionDocs } = await payload.find({
    collection: 'options',
    depth: 0,
    limit: 100,
    sort: 'priceModifier',
    where: { and: [{ isActive: { equals: true } }, { status: { equals: 'published' } }] },
  })

  const materials = (product.materials || []).filter(
    (item): item is Material => typeof item !== 'number' && item.isActive !== false,
  )
  const fabrics = (product.fabrics || []).filter(
    (item): item is Fabric => typeof item !== 'number' && item.isActive !== false,
  )
  const variants = (variantDocs as ProductVariant[]).map((variant) => ({
    id: variant.id,
    price: variant.salePrice || variant.price,
    sleepingWidth: variant.sleepingWidth,
    sku: variant.sku,
    title: variant.title,
  }))
  const options = (optionDocs as Option[])
    .filter(
      (option) =>
        !option.compatibleProductTypes?.length ||
        option.compatibleProductTypes.includes(product.type),
    )
    .map((option) => ({
      id: option.id,
      name: option.name,
      priceModifier: option.priceModifier,
      slug: option.slug,
    }))

  return (
    <main className="page-shell">
      <Container className="product-page">
        <Link className="back-link" href="/catalog">
          ← Вернуться в каталог
        </Link>

        <section className="product-hero">
          <ProductImage className="product-main-image" media={product.media} title={product.title} />
          <div className="product-summary">
            <Badge>{productTypeLabels[product.type]}</Badge>
            <h1>{product.title}</h1>
            <p className="product-lead">{product.shortDescription}</p>
            <div className="price-row price-large">
              <strong>от {formatPrice(product.basePrice)}</strong>
              {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
            </div>
            <dl className="summary-list">
              <div><dt>Тип</dt><dd>{productTypeLabels[product.type]}</dd></div>
              <div><dt>Спальное место</dt><dd>{product.sleepingWidth} × 200 см</dd></div>
              <div><dt>Наличие</dt><dd>{availabilityLabels[product.availabilityStatus]}</dd></div>
              <div><dt>Изготовление</dt><dd>{product.productionTimeDays} дней</dd></div>
            </dl>
            <Button href="#configurator" size="lg">Рассчитать проект</Button>
            <div className="trust-badges">
              {['Производитель', 'Доставка по РФ', 'Предварительный расчёт', 'ЛК после оплаты'].map((item) => <Badge key={item} variant="neutral">✓ {item}</Badge>)}
            </div>
          </div>
        </section>

        <section className="detail-section">
          <h2>О модели</h2>
          <p className="long-copy">{richTextToPlainText(product.description)}</p>
        </section>

        <section className="detail-section">
          <h2>Характеристики</h2>
          <dl className="feature-list">
            {product.features?.map((feature) => (
              <div key={feature.id || `${feature.label}-${feature.value}`}>
                <dt>{feature.label}</dt><dd>{feature.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="dimensions-block">
          <div><p className="eyebrow">Проверка помещения</p><h2>Проверьте, влезет ли модель в комнату</h2><p>До производства менеджер уточнит стену, проходы и зону раскрытия. Схема станет частью подтверждённого проекта.</p></div>
          <div className="dimension-scheme">
            <span className="dimension-bed">{product.sleepingWidth} × 200 см</span>
            <i className="dimension-arc" />
            <dl><div><dt>Спальное место</dt><dd>{product.sleepingWidth} × 200 см</dd></div><div><dt>Глубина в сложенном виде</dt><dd>уточняется по модели</dd></div><div><dt>Зона раскрытия</dt><dd>проверит менеджер</dd></div><div><dt>Запас прохода</dt><dd>заложим в проект</dd></div></dl>
          </div>
        </section>

        <ConfiguratorLite
          fabrics={fabrics.map((fabric) => ({
            colorHex: fabric.colorHex,
            id: fabric.id,
            name: fabric.name,
            priceModifier: fabric.priceModifier,
            slug: fabric.slug,
          }))}
          materials={materials.map((material) => ({
            colorHex: material.colorHex,
            id: material.id,
            name: material.name,
            priceModifier: material.priceModifier,
            slug: material.slug,
          }))}
          options={options}
          product={{
            basePrice: product.basePrice,
            id: product.id,
            slug: product.slug,
            title: product.title,
          }}
          variants={variants}
        />

        <section className="detail-section materials-story">
          <div><p className="eyebrow">Материалы</p><h2>Корпус, фасады и ткань в одной палитре</h2><p className="long-copy">Доступные декоры и ткани показаны в конфигураторе. Менеджер проверит совместимость выбранных материалов с моделью и мягкими элементами.</p></div>
          <div className="material-swatches">{materials.slice(0, 6).map((material) => <article key={material.id}><i style={{ backgroundColor: material.colorHex }} /><strong>{material.name}</strong><span>{material.priceModifier ? `+ ${formatPrice(material.priceModifier)}` : 'Без доплаты'}</span></article>)}</div>
        </section>

        <section className="trust-section">
          <div><span>01</span><h3>Проект до производства</h3><p>Проверяем размер, комплектацию и стоимость до запуска заказа.</p></div>
          <div><span>02</span><h3>Собственный контроль</h3><p>Механизм, материалы и сборка проходят проверку производителя.</p></div>
          <div><span>03</span><h3>Поддержка после монтажа</h3><p>Сохраняем конфигурацию и историю вашего проекта.</p></div>
        </section>

        <section className="faq-section">
          <div><p className="eyebrow">Коротко о важном</p><h2>Частые вопросы</h2></div>
          <div className="faq-list">
            <details open><summary>Это окончательная цена?</summary><p>Нет, на странице показана предварительная стоимость. Менеджер подтвердит её после проверки размеров и проекта.</p></details>
            <details><summary>Можно изменить материалы?</summary><p>Да, доступные декоры ЛДСП и ткани выбираются в конфигураторе.</p></details>
            <details><summary>Вы доставляете по России?</summary><p>Да. Условия и стоимость доставки зависят от города и состава заказа.</p></details>
          </div>
        </section>

        <section className="detail-section">
          <h2>Упаковка и доставка</h2>
          <div className="package-list">
            {packages.map((item) => (
              <article key={item.id}>
                <strong>{item.placesCount} мест</strong>
                <span>{item.length} × {item.width} × {item.height} см</span>
                <span>{item.weight} кг</span>
                {item.logisticsComment && <small>{item.logisticsComment}</small>}
              </article>
            ))}
          </div>
        </section>

      </Container>
    </main>
  )
}
