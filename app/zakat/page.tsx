import type { Metadata } from 'next'
import { ZakatCalculator } from '@/components/zakat-calculator'

export const metadata: Metadata = {
  title: 'Calcul de la Zakat — Espace Layène',
  description:
    'Calculez votre Zakat (2,5 %) en FCFA, EUR ou USD selon le seuil du Nisab (or ou argent) sur Espace Layène.',
}

export default function ZakatPage() {
  return <ZakatCalculator />
}
