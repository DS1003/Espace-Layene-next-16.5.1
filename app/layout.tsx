import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { GoogleAnalytics } from '@/components/google-analytics'
import { JsonLd } from '@/components/json-ld'
import { LocaleProvider } from '@/components/locale-provider'
import { PrayerScheduleProvider } from '@/components/prayer-schedule-provider'
import { PreloadResources } from '@/components/preload-resources'
import { PublicChrome } from '@/components/public-chrome'
import { getSeoSettings } from '@/lib/seo/settings-db'
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '@/lib/seo/structured-data'
import './fonts.css'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSeoSettings()
  const defaultTitle = `${settings.siteName} — ${settings.siteTagline}`

  const verification: Metadata['verification'] =
    settings.googleSiteVerification || settings.bingSiteVerification
      ? {
          ...(settings.googleSiteVerification ? { google: settings.googleSiteVerification } : {}),
          ...(settings.bingSiteVerification
            ? { other: { 'msvalidate.01': settings.bingSiteVerification } }
            : {}),
        }
      : undefined

  const absoluteDefaultOgImage = settings.defaultOgImage.startsWith('http')
    ? settings.defaultOgImage
    : `${settings.siteUrl.replace(/\/+$/, '')}${settings.defaultOgImage.startsWith('/') ? '' : '/'}${settings.defaultOgImage}`
  const isDefaultOgCard = settings.defaultOgImage === '/images/og-espace-layene.jpg'
  const ogMime = /\.jpe?g$/i.test(settings.defaultOgImage)
    ? 'image/jpeg'
    : /\.png$/i.test(settings.defaultOgImage)
      ? 'image/png'
      : /\.webp$/i.test(settings.defaultOgImage)
        ? 'image/webp'
        : undefined

  return {
    metadataBase: new URL(settings.siteUrl),
    applicationName: settings.siteName,
    title: {
      default: defaultTitle,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.defaultDescription,
    generator: settings.siteName,
    robots: settings.robotsIndexEnabled
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        }
      : { index: false, follow: false },
    openGraph: {
      title: defaultTitle,
      description: settings.defaultDescription,
      url: settings.siteUrl,
      siteName: settings.siteName,
      locale: 'fr_SN',
      type: 'website',
      images: [
        {
          url: absoluteDefaultOgImage,
          secureUrl: absoluteDefaultOgImage,
          alt: settings.defaultOgImageAlt,
          ...(ogMime ? { type: ogMime } : {}),
          ...(isDefaultOgCard ? { width: 1200, height: 630 } : {}),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: defaultTitle,
      description: settings.defaultDescription,
      images: [absoluteDefaultOgImage],
      ...(settings.twitterHandle ? { site: settings.twitterHandle } : {}),
    },
    verification,
    icons: {
      icon: [
        { url: '/favicon.ico?v=2', sizes: '48x48', type: 'image/x-icon' },
        { url: '/images/favicon-48.png?v=2', sizes: '48x48', type: 'image/png' },
        { url: '/images/favicon-96.png?v=2', sizes: '96x96', type: 'image/png' },
        { url: '/images/favicon-144.png?v=2', sizes: '144x144', type: 'image/png' },
        { url: '/images/favicon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      ],
      shortcut: '/favicon.ico?v=2',
      apple: [{ url: '/images/apple-touch-icon.png?v=2', sizes: '180x180', type: 'image/png' }],
    },
  }
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0E5585',
  viewportFit: 'cover',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await getSeoSettings()

  return (
    <html lang="fr">
      <body className="antialiased">
        <PreloadResources />
        <JsonLd data={[buildOrganizationJsonLd(settings), buildWebSiteJsonLd(settings)]} />
        <LocaleProvider>
          <PrayerScheduleProvider>
            <PublicChrome />
            {children}
          </PrayerScheduleProvider>
        </LocaleProvider>
        <GoogleAnalytics measurementId={settings.ga4MeasurementId} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
