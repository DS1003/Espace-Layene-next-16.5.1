import Script from 'next/script'
import { isValidGa4MeasurementId } from '@/lib/seo/types'

/**
 * Optional Google Analytics 4 loader.
 * Renders nothing unless a valid G-XXXXXXXXXX measurement ID is explicitly configured.
 * Note: requires allowing googletagmanager.com / google-analytics.com in CSP if enabled in production.
 */
export function GoogleAnalytics({ measurementId }: { measurementId: string | null }) {
  if (
    process.env.NODE_ENV !== 'production' ||
    !measurementId ||
    !isValidGa4MeasurementId(measurementId)
  ) {
    return null
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="espace-layene-ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}', { anonymize_ip: true });`}
      </Script>
    </>
  )
}
