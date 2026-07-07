import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

type Item = { title: string; text: string }

export function MarketingPage({
  eyebrow,
  title,
  intro,
  items,
  note,
}: {
  eyebrow: string
  title: string
  intro: string
  items: Item[]
  note: string
}) {
  return (
    <main className="page-shell">
      <section className="inner-hero soft-grid-bg">
        <Container>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="hero-actions">
            <Button href="/catalog">Выбрать модель</Button>
            <Button href="/catalog#catalog-grid" variant="secondary">Рассчитать проект</Button>
          </div>
        </Container>
      </section>
      <Section>
        <Container>
          <div className="info-grid">
            {items.map((item, index) => (
              <article className="info-card" key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="compact-cta-section">
        <Container className="compact-cta">
          <div><p className="eyebrow">Следующий шаг</p><h2>{note}</h2><p>Подберём размер под комнату и заранее проверим комплектацию.</p></div>
          <Button href="/catalog" size="lg">Перейти в каталог</Button>
        </Container>
      </Section>
    </main>
  )
}
