import type {
  ConfiguratorChoice,
  ConfiguratorProduct,
  ConfiguratorVariant,
  PricingModifier,
  PricingResult,
} from '@/types/configurator'

type CalculatePricingInput = {
  product: ConfiguratorProduct
  selectedFabric?: ConfiguratorChoice | null
  selectedMaterial?: ConfiguratorChoice | null
  selectedOptions?: ConfiguratorChoice[]
  selectedVariant?: ConfiguratorVariant | null
}

export function calculatePricing({
  product,
  selectedFabric,
  selectedMaterial,
  selectedOptions = [],
  selectedVariant,
}: CalculatePricingInput): PricingResult {
  const modifiers: PricingModifier[] = []

  if (selectedVariant) {
    modifiers.push({
      amount: selectedVariant.price - product.basePrice,
      code: 'variant',
      id: selectedVariant.id,
      label: `Размер ${selectedVariant.sleepingWidth} × 200 см`,
    })
  }

  if (selectedMaterial) {
    modifiers.push({
      amount: selectedMaterial.priceModifier,
      code: 'material',
      id: selectedMaterial.id,
      label: `ЛДСП: ${selectedMaterial.name}`,
    })
  }

  if (selectedFabric) {
    modifiers.push({
      amount: selectedFabric.priceModifier,
      code: 'fabric',
      id: selectedFabric.id,
      label: `Ткань: ${selectedFabric.name}`,
    })
  }

  for (const option of selectedOptions) {
    modifiers.push({
      amount: option.priceModifier,
      code: 'option',
      id: option.id,
      label: option.name,
    })
  }

  return {
    basePrice: product.basePrice,
    currency: 'RUB',
    isPreliminary: true,
    modifiers,
    totalPrice: product.basePrice + modifiers.reduce((sum, item) => sum + item.amount, 0),
  }
}
