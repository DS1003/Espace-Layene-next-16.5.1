import type { Metadata } from 'next'
import { ZakatCalculator } from '@/components/zakat-calculator'

export const metadata: Metadata = {
  title: 'Calcul de la Zakat (Asaka) — Espace Layène',
  description:
    'Calculez votre Zakat selon le rite malékite et les repères de la confrérie Layène : Zakat al-Mal (2,5 %) et Mouroum Koor (Zakat al-Fitr).',
}

export default function ZakatPage() {
  return <ZakatCalculator />
}
