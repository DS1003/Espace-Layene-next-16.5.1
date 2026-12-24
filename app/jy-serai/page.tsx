import type { Metadata } from 'next'
import { PosterGenerator } from '@/components/poster-generator'

export const metadata: Metadata = {
  title: 'Créer mon affiche « J’y serai ! » — Appel 2027 · Espace Layène',
  description:
    'Ajoutez votre photo dans le blason officiel du 148ᵉ anniversaire de l’Appel (09–10 janvier 2027) et partagez votre affiche #FARLOOTICIAPPELBI.',
  openGraph: {
    title: 'Appel 2027 — Créez votre affiche « J’y serai ! »',
    description:
      'Personnalisez votre affiche officielle du 148ᵉ anniversaire de l’Appel en quelques secondes et partagez-la sur vos réseaux.',
    images: ['/images/affiche-appel-2027.jpg'],
  },
}

export default function JySeraiPage() {
  return <PosterGenerator />
}
