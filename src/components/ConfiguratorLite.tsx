'use client'

import { useMemo, useState } from 'react'

import { formatPrice } from '@/lib/format'
import { calculatePricing } from '@/services/pricing'
import type {
  ConfiguratorChoice,
  ConfiguratorProduct,
  ConfiguratorVariant,
  ProductConfiguration,
} from '@/types/configurator'

import { LeadForm } from './LeadForm'

type Props = {
  fabrics: ConfiguratorChoice[]
  materials: ConfiguratorChoice[]
  options: ConfiguratorChoice[]
  product: ConfiguratorProduct
  variants: ConfiguratorVariant[]
}

export function ConfiguratorLite({ fabrics, materials, options, product, variants }: Props) {
  const [variantId, setVariantId] = useState(variants[0]?.id ?? 0)
  const [materialId, setMaterialId] = useState(materials[0]?.id ?? 0)
  const [fabricId, setFabricId] = useState(fabrics[0]?.id ?? 0)
  const [optionIds, setOptionIds] = useState<number[]>([])

  const selectedVariant = variants.find((item) => item.id === variantId) ?? null
  const selectedMaterial = materials.find((item) => item.id === materialId) ?? null
  const selectedFabric = fabrics.find((item) => item.id === fabricId) ?? null
  const selectedOptions = options.filter((item) => optionIds.includes(item.id))
  const pricing = useMemo(
    () =>
      calculatePricing({
        product,
        selectedVariant,
        selectedMaterial,
        selectedFabric,
        selectedOptions,
      }),
    [product, selectedVariant, selectedMaterial, selectedFabric, selectedOptions],
  )

  const configuration: ProductConfiguration = {
    product,
    variant: selectedVariant,
    selectedWidth: selectedVariant?.sleepingWidth ?? 0,
    material: selectedMaterial,
    fabric: selectedFabric,
    options: selectedOptions,
    pricing,
    preliminaryPrice: pricing.totalPrice,
  }

  const toggleOption = (id: number) => {
    setOptionIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <section className="configurator" id="configurator">
      <div className="configurator-heading">
        <div>
          <p className="eyebrow">Конфигуратор-lite</p>
          <h2>Соберите комплектацию</h2>
        </div>
        <div className="configurator-total">
          <span>Предварительная цена</span>
          <strong>{formatPrice(pricing.totalPrice)}</strong>
        </div>
      </div>

      <div className="configurator-layout">
        <div className="configurator-controls">
          <fieldset>
            <legend>1. Ширина спального места</legend>
            <div className="choice-grid compact">
              {variants.map((variant) => (
                <label className="choice-card" key={variant.id}>
                  <input
                    checked={variant.id === variantId}
                    name="variant"
                    onChange={() => setVariantId(variant.id)}
                    type="radio"
                  />
                  <span><strong>{variant.sleepingWidth} × 200 см</strong><small>{formatPrice(variant.price)}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>2. Материал ЛДСП</legend>
            <div className="choice-grid">
              {materials.map((material) => (
                <label className="choice-card" key={material.id}>
                  <input
                    checked={material.id === materialId}
                    name="material"
                    onChange={() => setMaterialId(material.id)}
                    type="radio"
                  />
                  <i style={{ backgroundColor: material.colorHex }} />
                  <span><strong>{material.name}</strong><small>{material.priceModifier ? `+ ${formatPrice(material.priceModifier)}` : 'Без доплаты'}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          {fabrics.length > 0 && (
            <fieldset>
              <legend>3. Ткань</legend>
              <div className="choice-grid">
                {fabrics.map((fabric) => (
                  <label className="choice-card" key={fabric.id}>
                    <input
                      checked={fabric.id === fabricId}
                      name="fabric"
                      onChange={() => setFabricId(fabric.id)}
                      type="radio"
                    />
                    <i style={{ backgroundColor: fabric.colorHex }} />
                    <span><strong>{fabric.name}</strong><small>{fabric.priceModifier ? `+ ${formatPrice(fabric.priceModifier)}` : 'Без доплаты'}</small></span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend>{fabrics.length ? '4' : '3'}. Дополнительные опции</legend>
            <div className="choice-grid options">
              {options.map((option) => (
                <label className="choice-card" key={option.id}>
                  <input
                    checked={optionIds.includes(option.id)}
                    onChange={() => toggleOption(option.id)}
                    type="checkbox"
                  />
                  <span><strong>{option.name}</strong><small>+ {formatPrice(option.priceModifier)}</small></span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="pricing-card">
          <h3>Расчёт</h3>
          <div className="pricing-line"><span>Базовая цена</span><strong>{formatPrice(pricing.basePrice)}</strong></div>
          {pricing.modifiers.map((modifier) => (
            <div className="pricing-line" key={`${modifier.code}-${modifier.id}`}>
              <span>{modifier.label}</span>
              <strong>{modifier.amount ? `${modifier.amount > 0 ? '+' : '−'} ${formatPrice(Math.abs(modifier.amount))}` : '0 ₽'}</strong>
            </div>
          ))}
          <div className="pricing-final"><span>Итого</span><strong>{formatPrice(pricing.totalPrice)}</strong></div>
          <p>Цена предварительная, точный расчёт подтвердит менеджер.</p>
        </aside>
      </div>

      <div className="manager-preview">
        <div>
          <p className="eyebrow">Что получит менеджер</p>
          <h3>Полная выбранная конфигурация</h3>
          <dl>
            <div><dt>Модель</dt><dd>{product.title}</dd></div>
            <div><dt>Размер</dt><dd>{configuration.selectedWidth} × 200 см</dd></div>
            <div><dt>Материал</dt><dd>{selectedMaterial?.name || 'Не выбран'}</dd></div>
            <div><dt>Ткань</dt><dd>{selectedFabric?.name || 'Не требуется'}</dd></div>
            <div><dt>Опции</dt><dd>{selectedOptions.map((item) => item.name).join(', ') || 'Без опций'}</dd></div>
            <div><dt>Цена</dt><dd>{formatPrice(pricing.totalPrice)}</dd></div>
          </dl>
        </div>
        <div id="lead-form">
          <h3>Рассчитать проект</h3>
          <p>Оставьте контакты — менеджер проверит расчёт и свяжется с вами.</p>
          <LeadForm configuration={configuration} />
        </div>
      </div>
    </section>
  )
}
