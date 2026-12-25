import type { Metadata } from 'next'
import { AboutPage } from '@/components/about-page'

export const metadata: Metadata = {
  title: 'À-propos — Espace Layène · Une vitrine du Mahdi et du Messie (PSL)',
  description:
    'Découvrez la mission, les engagements éditoriaux et les ressources numériques d’Espace Layène : préserver la mémoire, transmettre l’héritage du Mahdi (PSL) et rassembler la communauté en français, arabe et wolof.',
  openGraph: {
    title: 'À-propos d’Espace Layène',
    description:
      'Préserver la mémoire. Transmettre l’héritage. Rassembler les générations au Sénégal et dans la diaspora.',
    images: ['/images/hero-mosquee-cotiere.png'],
  },
}

export default function AboutRoute() {
  return <AboutPage />
}
