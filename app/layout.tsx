import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { LocaleProvider } from '@/components/locale-provider'
import { PrayerScheduleProvider } from '@/components/prayer-schedule-provider'
import { PublicChrome } from '@/components/public-chrome'
import './fonts.css'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://espacelayene.org'
const siteTitle = 'Espace Layène — Une vitrine du Mahdi et du Messie (PSE)'
const siteDescription =
  'Espace Layène — Une vitrine du Mahdi et du Messie (PSE). Préserver la mémoire, transmettre l’héritage et rassembler la communauté layène.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  generator: 'Espace Layène',
  openGraph: {
    title: 'Espace Layène — Une vitrine du Mahdi et du Messie (PSE)',
    description:
      'Une vitrine du Mahdi et du Messie (PSE) : enseignements, bibliothèque, poésies, lieux saints et repères quotidiens.',
    locale: 'fr_SN',
    type: 'website',
    images: [
      {
        url: '/images/hero-mosquee-cotiere.png',
        alt: 'Mosquée côtière sous la lune étoilée — Espace Layène',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Espace Layène — Une vitrine du Mahdi et du Messie (PSE)',
    description:
      'Une vitrine du Mahdi et du Messie (PSE) : enseignements, bibliothèque, poésies, lieux saints et repères quotidiens.',
    images: ['/images/hero-mosquee-cotiere.png'],
  },
  icons: {
    icon: [{ url: '/images/favicon-espace-layene-v3.png', sizes: '256x256', type: 'image/png' }],
    shortcut: '/images/favicon-espace-layene-v3.png',
    apple: '/images/favicon-espace-layene-v3.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0E5585',
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <LocaleProvider>
          <PrayerScheduleProvider>
            <PublicChrome />
            {children}
          </PrayerScheduleProvider>
        </LocaleProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
