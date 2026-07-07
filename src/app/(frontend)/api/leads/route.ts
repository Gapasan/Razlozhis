import config from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse } from 'next/server'

import { formatPrice } from '@/lib/format'
import { calculatePricing } from '@/services/pricing'
import type { ProductConfiguration } from '@/types/configurator'

type LeadRequest = {
  city?: unknown
  comment?: unknown
  configuration?: unknown
  email?: unknown
  name?: unknown
  phone?: unknown
  preliminaryPrice?: unknown
  productId?: unknown
  source?: unknown
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

const widthLabel = (width?: number | null) => (width ? `${width}x200` : '')

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadRequest
    const name = text(body.name)
    const phone = text(body.phone)
    const city = text(body.city)
    const productId = Number(body.productId)

    if (!name || !phone || !city) {
      return NextResponse.json(
        { error: 'Заполните имя, телефон и город.' },
        { status: 400 },
      )
    }

    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: 'Товар не найден.' }, { status: 400 })
    }

    const payload = await getPayload({ config })
    const product = await payload.findByID({
      collection: 'products',
      id: productId,
      overrideAccess: true,
    })

    if (product.status !== 'published') {
      return NextResponse.json({ error: 'Товар недоступен.' }, { status: 404 })
    }

    let configuration: ProductConfiguration | { productId: number; productTitle: string }
    let preliminaryPrice: number | undefined
    let source: 'product_configurator' | 'product_page' = 'product_page'
    let productTitle = product.title
    let productSlug = product.slug
    let selectedWidthLabel = ''
    let selectedMaterialName = ''
    let selectedFabricName = ''
    let selectedOptionsText = ''
    let configurationSummary = `${product.title}; заявка со страницы товара.`

    if (
      body.source === 'product_configurator' &&
      body.configuration &&
      typeof body.configuration === 'object'
    ) {
      const incoming = body.configuration as Partial<ProductConfiguration>
      const variantId = Number(incoming.variant?.id)
      const materialId = Number(incoming.material?.id)
      const fabricId = incoming.fabric?.id ? Number(incoming.fabric.id) : null
      const optionIds = Array.isArray(incoming.options)
        ? [...new Set(incoming.options.map((item) => Number(item.id)).filter(Number.isInteger))]
        : []

      if (!Number.isInteger(variantId) || !Number.isInteger(materialId)) {
        return NextResponse.json({ error: 'Выберите размер и материал.' }, { status: 400 })
      }

      const [variant, material, fabric, optionResult] = await Promise.all([
        payload.findByID({ collection: 'product-variants', id: variantId, overrideAccess: true }),
        payload.findByID({ collection: 'materials', id: materialId, overrideAccess: true }),
        fabricId
          ? payload.findByID({ collection: 'fabrics', id: fabricId, overrideAccess: true })
          : Promise.resolve(null),
        optionIds.length
          ? payload.find({
              collection: 'options',
              limit: optionIds.length,
              overrideAccess: true,
              where: { id: { in: optionIds } },
            })
          : Promise.resolve({ docs: [] }),
      ])

      const variantProductId =
        typeof variant.product === 'number' ? variant.product : variant.product.id
      const productMaterialIds = (product.materials || []).map((item) =>
        typeof item === 'number' ? item : item.id,
      )
      const productFabricIds = (product.fabrics || []).map((item) =>
        typeof item === 'number' ? item : item.id,
      )

      if (
        variantProductId !== product.id ||
        variant.isActive === false ||
        optionResult.docs.length !== optionIds.length ||
        !productMaterialIds.includes(material.id) ||
        material.isActive === false ||
        (fabric && (!productFabricIds.includes(fabric.id) || fabric.isActive === false)) ||
        optionResult.docs.some(
          (option) =>
            option.isActive === false ||
            option.status !== 'published' ||
            (option.compatibleProductTypes?.length &&
              !option.compatibleProductTypes.includes(product.type)),
        )
      ) {
        return NextResponse.json({ error: 'Выбранная комплектация недоступна.' }, { status: 400 })
      }

      const productInput = {
        basePrice: product.basePrice,
        id: product.id,
        slug: product.slug,
        title: product.title,
      }
      const variantInput = {
        id: variant.id,
        price: variant.salePrice || variant.price,
        sleepingWidth: variant.sleepingWidth,
        sku: variant.sku,
        title: variant.title,
      }
      const materialInput = {
        colorHex: material.colorHex,
        id: material.id,
        name: material.name,
        priceModifier: material.priceModifier,
        slug: material.slug,
      }
      const fabricInput = fabric
        ? {
            colorHex: fabric.colorHex,
            id: fabric.id,
            name: fabric.name,
            priceModifier: fabric.priceModifier,
            slug: fabric.slug,
          }
        : null
      const optionInputs = optionResult.docs.map((option) => ({
        id: option.id,
        name: option.name,
        priceModifier: option.priceModifier,
        slug: option.slug,
      }))
      const pricing = calculatePricing({
        product: productInput,
        selectedFabric: fabricInput,
        selectedMaterial: materialInput,
        selectedOptions: optionInputs,
        selectedVariant: variantInput,
      })

      configuration = {
        product: productInput,
        variant: variantInput,
        selectedWidth: variant.sleepingWidth,
        material: materialInput,
        fabric: fabricInput,
        options: optionInputs,
        pricing,
        preliminaryPrice: pricing.totalPrice,
      }
      preliminaryPrice = pricing.totalPrice
      source = 'product_configurator'
      productTitle = productInput.title
      productSlug = productInput.slug
      selectedWidthLabel = widthLabel(variantInput.sleepingWidth)
      selectedMaterialName = materialInput.name
      selectedFabricName = fabricInput?.name || 'нет'
      selectedOptionsText = optionInputs.length
        ? optionInputs.map((option) => option.name).join(', ')
        : 'нет'
      configurationSummary = [
        productInput.title,
        selectedWidthLabel ? `размер ${selectedWidthLabel}` : '',
        selectedMaterialName ? `ЛДСП: ${selectedMaterialName}` : '',
        `ткань: ${selectedFabricName}`,
        `опции: ${selectedOptionsText}`,
        `предварительная цена: ${formatPrice(preliminaryPrice)}`,
      ]
        .filter(Boolean)
        .join('; ')
    } else {
      configuration = { productId, productTitle: product.title }
    }

    const lead = await payload.create({
      collection: 'leads',
      overrideAccess: true,
      data: {
        name,
        phone,
        city,
        clientComment: text(body.comment) || undefined,
        comment: text(body.comment) || undefined,
        configuration: JSON.parse(JSON.stringify(configuration)),
        configurationSummary,
        email: text(body.email) || undefined,
        interestedProduct: product.id,
        preliminaryPrice,
        productTitle,
        productSlug,
        product: product.id,
        selectedFabricName,
        selectedMaterialName,
        selectedOptionsText,
        selectedWidthLabel,
        source,
        status: 'new',
      } as never,
    })

    return NextResponse.json({ id: lead.id, success: true }, { status: 201 })
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Не удалось создать лид:', error)
    }
    return NextResponse.json(
      { error: 'Не удалось отправить заявку. Попробуйте ещё раз.' },
      { status: 500 },
    )
  }
}
