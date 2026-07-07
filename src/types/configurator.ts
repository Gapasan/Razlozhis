export type ConfiguratorProduct = {
  basePrice: number
  id: number
  slug: string
  title: string
}

export type ConfiguratorVariant = {
  id: number
  price: number
  sleepingWidth: number
  sku: string
  title: string
}

export type ConfiguratorChoice = {
  colorHex?: string
  id: number
  name: string
  priceModifier: number
  slug: string
}

export type PricingModifier = {
  amount: number
  code: 'variant' | 'material' | 'fabric' | 'option'
  id: number
  label: string
}

export type PricingResult = {
  basePrice: number
  currency: 'RUB'
  isPreliminary: true
  modifiers: PricingModifier[]
  totalPrice: number
}

export type ProductConfiguration = {
  fabric: ConfiguratorChoice | null
  material: ConfiguratorChoice | null
  options: ConfiguratorChoice[]
  preliminaryPrice: number
  pricing: PricingResult
  product: ConfiguratorProduct
  selectedWidth: number
  variant: ConfiguratorVariant | null
}
