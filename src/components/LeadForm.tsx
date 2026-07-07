'use client'

import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import type { ProductConfiguration } from '@/types/configurator'

export function LeadForm({ configuration }: { configuration: ProductConfiguration }) {
  const [status, setStatus] = useState<{ error?: string; success?: boolean }>({})
  const [pending, setPending] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setStatus({})

    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          productId: configuration.product.id,
          configuration,
          preliminaryPrice: configuration.preliminaryPrice,
          source: 'product_configurator',
        }),
      })
      const result = (await response.json()) as { error?: string }

      if (!response.ok) {
        setStatus({ error: result.error || 'Не удалось отправить заявку. Попробуйте ещё раз.' })
        return
      }

      form.reset()
      setStatus({ success: true })
    } catch {
      setStatus({ error: 'Нет связи с сервером. Попробуйте ещё раз.' })
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="lead-form" onSubmit={submit}>
      <Input autoComplete="name" id="name" label="Имя *" name="name" required />
      <Input autoComplete="tel" id="phone" label="Телефон *" name="phone" required type="tel" />
      <Input autoComplete="address-level2" id="city" label="Город *" name="city" required />
      <Textarea className="full-width" id="comment" label="Комментарий" name="comment" rows={4} />
      <Button className="full-width" disabled={pending} size="lg" type="submit">
        {pending ? 'Отправляем…' : 'Рассчитать проект'}
      </Button>
      {status.success && <p className="form-success full-width">Заявка отправлена. Менеджер получил вашу комплектацию и свяжется с вами для точного расчёта.</p>}
      {status.error && <p className="form-error full-width">{status.error}</p>}
    </form>
  )
}
