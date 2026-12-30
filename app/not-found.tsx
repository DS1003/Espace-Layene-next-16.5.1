import type { Metadata } from 'next'
import { NotFoundView } from '@/components/not-found-view'

export const metadata: Metadata = {
  title: 'Page introuvable (404)',
  description: 'La page demandée n’existe pas ou a été déplacée.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return <NotFoundView />
}
