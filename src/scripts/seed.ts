import { getPayload } from 'payload'

import config from '@payload-config'
import type { Lead, User } from '@/payload-types'

const richText = (text: string) => ({
  root: {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
        direction: 'ltr' as const,
        format: '',
        indent: 0,
        textFormat: 0,
        textStyle: '',
        version: 1,
      },
    ],
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    version: 1,
  },
})

const categories = [
  ['Вертикальные шкаф-кровати', 'vertikalnye-shkaf-krovati'],
  ['Горизонтальные шкаф-кровати', 'gorizontalnye-shkaf-krovati'],
  ['Шкаф-кровати с диваном', 'shkaf-krovati-s-divanom'],
  ['Шкаф-кровати со столом', 'shkaf-krovati-so-stolom'],
  ['Двухъярусные решения', 'dvuhyarusnye-resheniya'],
] as const

const materials = [
  ['Белый', 'belyi', '#F4F2ED', 0],
  ['Дуб Сонома', 'dub-sonoma', '#C9A77A', 4500],
  ['Графит', 'grafit', '#4B4F52', 6500],
  ['Бетон светлый', 'beton-svetlyi', '#B8B5AE', 7000],
] as const

const fabrics = [
  ['Серый велюр', 'seryi-velyur', '#777B80', 0],
  ['Бежевый велюр', 'bezhevyi-velyur', '#C9B59D', 3500],
  ['Синий велюр', 'sinii-velyur', '#34506F', 4500],
  ['Коричневая рогожка', 'korichnevaya-rogozhka', '#766052', 3000],
] as const

const options = [
  ['Антресоль', 'antresol', 18000, ['vertical', 'horizontal', 'sofa', 'table']],
  ['Пенал левый', 'penal-levyi', 24000, ['vertical', 'horizontal', 'sofa', 'table']],
  ['Пенал правый', 'penal-pravyi', 24000, ['vertical', 'horizontal', 'sofa', 'table']],
  ['Полки', 'polki', 9000, ['vertical', 'horizontal', 'sofa', 'table', 'bunk']],
  ['Усиленный механизм', 'usilennyi-mehanizm', 15000, ['vertical', 'horizontal', 'sofa', 'table']],
  ['Подсветка', 'podsvetka', 7500, ['vertical', 'horizontal', 'sofa', 'table', 'bunk']],
] as const

const products = [
  {
    title: 'Вертикальная шкаф-кровать 90x200',
    slug: 'vertikalnaya-shkaf-krovat-90x200',
    category: 'vertikalnye-shkaf-krovati',
    type: 'vertical' as const,
    width: 90,
    price: 119900,
    oldPrice: 134900,
  },
  {
    title: 'Вертикальная шкаф-кровать 120x200',
    slug: 'vertikalnaya-shkaf-krovat-120x200',
    category: 'vertikalnye-shkaf-krovati',
    type: 'vertical' as const,
    width: 120,
    price: 139900,
    oldPrice: 154900,
  },
  {
    title: 'Шкаф-кровать с диваном 140x200',
    slug: 'shkaf-krovat-s-divanom-140x200',
    category: 'shkaf-krovati-s-divanom',
    type: 'sofa' as const,
    width: 140,
    price: 189900,
    oldPrice: 209900,
  },
  {
    title: 'Шкаф-кровать с диваном 160x200',
    slug: 'shkaf-krovat-s-divanom-160x200',
    category: 'shkaf-krovati-s-divanom',
    type: 'sofa' as const,
    width: 160,
    price: 209900,
    oldPrice: 229900,
  },
  {
    title: 'Горизонтальная шкаф-кровать 90x200',
    slug: 'gorizontalnaya-shkaf-krovat-90x200',
    category: 'gorizontalnye-shkaf-krovati',
    type: 'horizontal' as const,
    width: 90,
    price: 124900,
    oldPrice: 139900,
  },
]

const upsert = async (
  payload: Awaited<ReturnType<typeof getPayload>>,
  collection: 'categories' | 'materials' | 'fabrics' | 'products' | 'packages' | 'options' | 'product-variants',
  field: 'slug' | 'code' | 'sku',
  value: string,
  data: Record<string, unknown>,
) => {
  const existing = await payload.find({
    collection,
    limit: 1,
    overrideAccess: true,
    where: { [field]: { equals: value } },
  })

  if (existing.docs[0]) {
    return payload.update({ collection, id: existing.docs[0].id, data, overrideAccess: true })
  }

  return payload.create({ collection, data, overrideAccess: true } as never)
}

const seed = async () => {
  const payload = await getPayload({ config })
  payload.logger.info('Добавляем demo-данные...')

  const categoryIds = new Map<string, number>()
  for (const [title, slug] of categories) {
    const category = await upsert(payload, 'categories', 'slug', slug, {
      title,
      slug,
      description: `${title} от производителя Razlozhis.ru`,
      seo: { title: `${title} — Razlozhis.ru`, description: `Каталог: ${title.toLowerCase()}.` },
    })
    categoryIds.set(slug, category.id)
  }

  const materialIds: number[] = []
  for (const [name, slug, colorHex, priceModifier] of materials) {
    const material = await upsert(payload, 'materials', 'slug', slug, {
      name,
      slug,
      code: slug,
      colorHex,
      priceModifier,
      isActive: true,
    })
    materialIds.push(material.id)
  }

  const fabricIds: number[] = []
  for (const [name, slug, colorHex, priceModifier] of fabrics) {
    const fabric = await upsert(payload, 'fabrics', 'slug', slug, {
      name,
      slug,
      vendorCode: slug,
      collection: 'Demo',
      colorHex,
      priceModifier,
      isActive: true,
    })
    fabricIds.push(fabric.id)
  }

  for (const [name, slug, priceModifier, compatibleProductTypes] of options) {
    await upsert(payload, 'options', 'slug', slug, {
      name,
      slug,
      code: slug,
      description: `${name} для индивидуальной комплектации мебели.`,
      priceModifier,
      isActive: true,
      status: 'published',
      compatibleProductTypes,
    })
  }

  for (const item of products) {
    const product = await upsert(payload, 'products', 'slug', item.slug, {
      title: item.title,
      slug: item.slug,
      shortDescription: 'Надёжная мебель-трансформер для удобного сна и свободного пространства.',
      description: richText(
        `${item.title} — практичное решение для квартиры. Усиленный металлический механизм помогает легко складывать кровать, а ортопедическое основание рассчитано на ежедневное использование.`,
      ),
      basePrice: item.price,
      oldPrice: item.oldPrice,
      status: 'published',
      category: categoryIds.get(item.category),
      type: item.type,
      sleepingWidth: item.width,
      availabilityStatus: 'made_to_order',
      productionTimeDays: 30,
      materials: materialIds,
      fabrics: item.type === 'sofa' ? fabricIds : [],
      features: [
        { label: 'Спальное место', value: `${item.width} × 200 см` },
        { label: 'Основание', value: 'Ортопедические ламели' },
        { label: 'Механизм', value: 'Газлифты с плавным ходом' },
        { label: 'Гарантия', value: '18 месяцев' },
      ],
      seo: {
        title: `${item.title} — купить в Razlozhis.ru`,
        description: `${item.title} от производителя. Изготовление за 30 дней, выбор материалов и тканей.`,
      },
    })

    const widths = item.type === 'sofa' ? [140, 160] : [90, 120, 140]
    for (const width of widths) {
      await upsert(payload, 'product-variants', 'sku', `${item.slug}-${width}`, {
        product: product.id,
        title: `${item.title.replace(/\d+x200$/, '')}${width}x200`,
        sku: `${item.slug}-${width}`,
        price: item.price + (width - item.width) * 650,
        sleepingWidth: width,
        isActive: true,
        dimensions: {
          width: width * 10 + 120,
          height: 2250,
          depth: 450,
        },
      })
    }

    await upsert(payload, 'packages', 'code', `package-${item.slug}`, {
      product: product.id,
      name: `Упаковка: ${item.title}`,
      code: `package-${item.slug}`,
      description: 'Комплект заводской упаковки для безопасной перевозки.',
      placesCount: item.type === 'sofa' ? 8 : 6,
      length: 210,
      width: item.width + 20,
      height: 55,
      weight: item.type === 'sofa' ? 185 : 145,
      logisticsComment: 'Перевозить вертикально, требуется два грузчика.',
      price: 0,
      isActive: true,
    })
  }

  payload.logger.info('Seed завершён: каталог, варианты, материалы, ткани, опции и упаковки готовы.')
  const seededProducts = await payload.find({
    collection: 'products',
    limit: 5,
    overrideAccess: true,
    sort: 'id',
  })
  const primaryProduct = seededProducts.docs[0]
  const secondaryProduct = seededProducts.docs[1] || primaryProduct
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  const overdue = new Date(today)
  overdue.setDate(today.getDate() - 2)

  const existingManager = await payload.find({
    collection: 'users',
    limit: 1,
    overrideAccess: true,
    where: { email: { equals: 'manager@razlozhis.local' } },
  })
  const demoManager = existingManager.docs[0]
    ? ((await payload.update({
        collection: 'users',
        data: {
          name: 'Демо-менеджер',
          role: 'manager',
        },
        id: existingManager.docs[0].id,
        overrideAccess: true,
      })) as User)
    : ((await payload.create({
        collection: 'users',
        data: {
          email: 'manager@razlozhis.local',
          name: 'Демо-менеджер',
          password: 'local-demo-manager-password',
          role: 'manager',
        },
        overrideAccess: true,
      })) as User)

  const upsertLead = async (phone: string, data: Record<string, unknown>) => {
    const existing = await payload.find({
      collection: 'leads',
      limit: 1,
      overrideAccess: true,
      where: { phone: { equals: phone } },
    })

    if (existing.docs[0]) {
      return payload.update({
        collection: 'leads',
        data,
        id: existing.docs[0].id,
        overrideAccess: true,
      } as never) as unknown as Promise<Lead>
    }

    return payload.create({ collection: 'leads', data, overrideAccess: true } as never) as unknown as Promise<Lead>
  }

  const demoLeads: Lead[] = [
    await upsertLead('+7 900 111-22-33', {
      city: 'Самара',
      clientComment: 'Хочу понять финальную стоимость с полками.',
      configuration: { demo: true, selectedOptions: ['Полки', 'Подсветка'] },
      configurationSummary: `${primaryProduct.title}; размер 140x200; ЛДСП: Белый; ткань: нет; опции: Полки, Подсветка; предварительная цена: 153 400 ₽.`,
      interestedProduct: primaryProduct.id,
      name: 'Анна Смирнова',
      phone: '+7 900 111-22-33',
      preliminaryPrice: 153400,
      product: primaryProduct.id,
      productSlug: primaryProduct.slug,
      productTitle: primaryProduct.title,
      selectedFabricName: 'нет',
      selectedMaterialName: 'Белый',
      selectedOptionsText: 'Полки, Подсветка',
      selectedWidthLabel: '140x200',
      source: 'product_configurator',
      status: 'new',
    }),
    await upsertLead('+7 900 222-33-44', {
      city: 'Тольятти',
      configuration: { demo: true, selectedOptions: ['Усиленный механизм'] },
      configurationSummary: `${secondaryProduct.title}; размер 160x200; ЛДСП: Дуб Сонома; ткань: Серый велюр; опции: Усиленный механизм; предварительная цена: 218 900 ₽.`,
      interestedProduct: secondaryProduct.id,
      lastContactAt: yesterday.toISOString(),
      managerComment: 'Клиент ждёт расчёт с доставкой.',
      name: 'Игорь Петров',
      phone: '+7 900 222-33-44',
      preliminaryPrice: 218900,
      product: secondaryProduct.id,
      productSlug: secondaryProduct.slug,
      productTitle: secondaryProduct.title,
      manager: demoManager.id,
      responsible: demoManager.id,
      selectedFabricName: 'Серый велюр',
      selectedMaterialName: 'Дуб Сонома',
      selectedOptionsText: 'Усиленный механизм',
      selectedWidthLabel: '160x200',
      source: 'product_configurator',
      status: 'calculation',
      statusChangedAt: yesterday.toISOString(),
      takenAt: yesterday.toISOString(),
    }),
    await upsertLead('+7 900 333-44-55', {
      city: 'Самара',
      clientComment: 'Пока дорого.',
      configuration: { demo: true },
      configurationSummary: `${primaryProduct.title}; заявка со страницы товара; предварительная цена: 124 900 ₽.`,
      interestedProduct: primaryProduct.id,
      name: 'Мария Орлова',
      phone: '+7 900 333-44-55',
      preliminaryPrice: 124900,
      product: primaryProduct.id,
      productSlug: primaryProduct.slug,
      productTitle: primaryProduct.title,
      refusalReason: 'Клиент выбрал готовое решение в наличии у другого продавца.',
      source: 'product_page',
      status: 'lost',
      statusChangedAt: today.toISOString(),
    }),
    await upsertLead('+7 900 444-55-66', {
      city: 'Геленджик',
      clientComment: 'Нужна кровать-трансформер для квартиры у моря.',
      configuration: { demo: true, selectedOptions: ['Антресоль'] },
      configurationSummary: `${primaryProduct.title}; размер 120x200; ЛДСП: Графит; ткань: нет; опции: Антресоль; предварительная цена: 167 900 ₽.`,
      interestedProduct: primaryProduct.id,
      name: 'Булатова Лиана Раилевна',
      phone: '+7 900 444-55-66',
      preliminaryPrice: 167900,
      product: primaryProduct.id,
      productSlug: primaryProduct.slug,
      productTitle: primaryProduct.title,
      selectedFabricName: 'нет',
      selectedMaterialName: 'Графит',
      selectedOptionsText: 'Антресоль',
      selectedWidthLabel: '120x200',
      source: 'product_page',
      status: 'new',
    }),
    await upsertLead('+7 900 555-66-77', {
      city: 'Самара',
      clientComment: 'Тестовый лид для проверки CRM-действий.',
      configuration: { demo: true, source: 'codex-runtime-check' },
      configurationSummary: `${secondaryProduct.title}; размер 140x200; ЛДСП: Белый; ткань: Серый велюр; опции: нет; предварительная цена: 189 900 ₽.`,
      interestedProduct: secondaryProduct.id,
      name: 'Тест конфигуратора Codex',
      phone: '+7 900 555-66-77',
      preliminaryPrice: 189900,
      product: secondaryProduct.id,
      productSlug: secondaryProduct.slug,
      productTitle: secondaryProduct.title,
      selectedFabricName: 'Серый велюр',
      selectedMaterialName: 'Белый',
      selectedOptionsText: 'нет',
      selectedWidthLabel: '140x200',
      source: 'product_configurator',
      status: 'new',
    }),
  ]

  const upsertTask = async (title: string, data: Record<string, unknown>) => {
    const existing = await payload.find({
      collection: 'tasks',
      limit: 1,
      overrideAccess: true,
      where: { title: { equals: title } },
    })

    if (existing.docs[0]) {
      return payload.update({
        collection: 'tasks',
        data,
        id: existing.docs[0].id,
        overrideAccess: true,
      } as never)
    }

    return payload.create({ collection: 'tasks', data, overrideAccess: true } as never)
  }

  await upsertTask('Позвонить Анне по комплектации', {
    comment: 'Уточнить полки и подсветку.',
    dueAt: today.toISOString(),
    dueDate: today.toISOString(),
    lead: demoLeads[0].id,
    priority: 'high',
    status: 'open',
    title: 'Позвонить Анне по комплектации',
    type: 'call',
  })
  await upsertTask('Подготовить расчёт для Игоря', {
    comment: 'Проверить доставку до Тольятти.',
    dueAt: overdue.toISOString(),
    dueDate: overdue.toISOString(),
    lead: demoLeads[1].id,
    priority: 'urgent',
    assignee: demoManager.id,
    responsible: demoManager.id,
    status: 'open',
    title: 'Подготовить расчёт для Игоря',
    type: 'calculation',
  })
  await upsertTask('Проверить причину отказа Марии', {
    comment: 'Добавить инсайт в аналитику отказов.',
    completedAt: today.toISOString(),
    dueAt: yesterday.toISOString(),
    dueDate: yesterday.toISOString(),
    lead: demoLeads[2].id,
    priority: 'normal',
    status: 'done',
    title: 'Проверить причину отказа Марии',
    type: 'follow_up',
  })
  await upsertTask('Follow-up по CRM-лиду', {
    comment: 'Проверить, что тестовый CRM-лид не потерялся после демо.',
    dueAt: today.toISOString(),
    dueDate: today.toISOString(),
    lead: demoLeads[4].id,
    priority: 'normal',
    status: 'open',
    title: 'Follow-up по CRM-лиду',
    type: 'follow_up',
  })

  await payload.destroy()
}

await seed()
