'use client'

import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'

export function QuickLeadForm({ productId }: { productId: number }) {
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<{ error?: string; success?: boolean }>({})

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
        body: JSON.stringify({ ...values, productId, source: 'product_page' }),
      })
      const result = (await response.json()) as { error?: string }
      if (!response.ok) {
        setStatus({ error: result.error || 'Не удалось отправить заявку.' })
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
    <form className="lead-form quick-lead-form" onSubmit={submit}>
      <Input autoComplete="name" id="quick-name" label="Имя *" name="name" required />
      <Input autoComplete="tel" id="quick-phone" label="Телефон *" name="phone" required type="tel" />
      <Input autoComplete="address-level2" id="quick-city" label="Город *" name="city" required />
      <Textarea className="full-width" id="quick-comment" label="Что нужно учесть?" name="comment" rows={3} />
      <Button className="full-width" disabled={pending} size="lg" type="submit">
        {pending ? 'Отправляем…' : 'Получить расчёт'}
      </Button>
      <p className="form-note full-width">Без обязательной оплаты. Менеджер проверит комплектацию и свяжется для точного расчёта.</p>
      {status.success && <p className="form-success full-width">Заявка отправлена. Менеджер получил ваши данные и скоро свяжется с вами.</p>}
      {status.error && <p className="form-error full-width">{status.error}</p>}
    </form>
  )
}
