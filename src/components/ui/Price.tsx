import { formatPrice } from '@/lib/format'

export function Price({ oldPrice, value, prefix = 'от' }: { oldPrice?: number | null; prefix?: string; value: number }) {
  return <div className="ui-price"><strong>{prefix} {formatPrice(value)}</strong>{oldPrice ? <del>{formatPrice(oldPrice)}</del> : null}</div>
}
