import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Amiri, Montserrat, Noto_Sans_Arabic, Poppins } from 'next/font/google'
import { LocaleProvider } from '@/components/locale-provider'
import './globals.css'

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

const montserrat = Montserrat({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['arabic', 'latin'],
  variable: '--font-amiri',
  display: 'swap',
})

const notoArabic = Noto_Sans_Arabic({
  weight: ['400', '500', '600', '700'],
  subsets: ['arabic'],
  variable: '--font-noto-arabic',
  display: 'swap',
})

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
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/images/logo-espace-layene.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0E5585',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${poppins.variable} ${montserrat.variable} ${amiri.variable} ${notoArabic.variable}`}
    >
      <body className="antialiased">
        <LocaleProvider>{children}</LocaleProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
