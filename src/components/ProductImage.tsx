import type { Media } from '@/payload-types'
import Image from 'next/image'

export function ProductImage({
  media,
  title,
  className = '',
}: {
  media?: (number | Media)[] | null
  title: string
  className?: string
}) {
  const image = media?.find((item): item is Media => typeof item !== 'number' && Boolean(item.url))

  if (image?.url) {
    // Payload serves uploaded media from the same origin.
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={image.alt || title} className={`product-image ${className}`} src={image.url} />
  }

  return (
    <div aria-label={`Изображение: ${title}`} className={`product-placeholder ${className}`} role="img">
      <Image alt="" height={133} src="/brand/head-logo.png" width={169} />
      <strong>{title}</strong>
      <span>Мебель, которая освобождает пространство</span>
    </div>
  )
}
