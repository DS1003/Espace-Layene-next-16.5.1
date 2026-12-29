import type { Metadata } from 'next'
import { ContactPage } from '@/components/contact-page'

export const metadata: Metadata = {
  title: 'Contact — Espace Layène · Une vitrine du Mahdi et du Messie (PSE)',
  description:
    'Contactez l’équipe d’Espace Layène par formulaire direct, téléphone ou WhatsApp (+221 77 863 32 41) pour toute question, contribution ou partenariat.',
  openGraph: {
    title: 'Contact — Espace Layène',
    description:
      'Écrivez directement à l’équipe d’Espace Layène ou joignez-nous au +221 77 863 32 41 (Téléphone & WhatsApp).',
    images: ['/images/bg-horaires-mosquee.jpg'],
  },
}

export default function ContactRoute() {
  return <ContactPage />
}
