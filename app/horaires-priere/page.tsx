import type { Metadata } from 'next'
import { PrayerTimesView } from '@/components/prayer-times-view'

export const metadata: Metadata = {
  title: 'Horaires de prière — Espace Layène',
  description:
    'Consultez les horaires de prière quotidiens pour Yoff, Cambérène, Dakar et les principales villes du Sénégal sur Espace Layène.',
}

export default function PrayerTimesPage() {
  return <PrayerTimesView />
}
