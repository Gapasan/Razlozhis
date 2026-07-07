import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import './globals.css'
import './brand-v2.css'
import { MobileStickyCTA } from '@/components/layout/MobileStickyCTA'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'

export const metadata: Metadata = {
  title: 'Razlozhis.ru — мебель-трансформер',
  description: 'Шкафы-кровати-трансформеры от производителя полного цикла.',
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileStickyCTA />
      </body>
    </html>
  )
}
