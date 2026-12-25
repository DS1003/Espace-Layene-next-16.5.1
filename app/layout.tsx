import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { LocaleProvider } from '@/components/locale-provider'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { SiteLoader } from '@/components/site-loader'
import { SmoothScrollProvider } from '@/components/smooth-scroll'
import { WelcomeAvatar } from '@/components/welcome-avatar'
import './fonts.css'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://espacelayene.org'
const siteTitle = 'Espace Layène — Préserver la mémoire, transmettre l’héritage'
const siteDescription =
  'Espace Layène rassemble, préserve et partage les ressources de la communauté pour transmettre un héritage vivant aux générations présentes et futures.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  generator: 'Espace Layène',
  openGraph: {
    title: 'Espace Layène — Une mémoire vivante',
    description: 'Préserver la mémoire et transmettre l’héritage aux générations présentes et futures.',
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
    title: 'Espace Layène — Une mémoire vivante',
    description: 'Préserver la mémoire et transmettre l’héritage aux générations présentes et futures.',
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
          <SmoothScrollProvider />
          <SiteLoader />
          {children}
          <MobileBottomNav />
          <WelcomeAvatar />
        </LocaleProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
