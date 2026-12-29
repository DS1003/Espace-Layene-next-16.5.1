'use client'

import { usePathname } from 'next/navigation'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { SiteLoader } from '@/components/site-loader'
import { SmoothScrollProvider } from '@/components/smooth-scroll'
import { WelcomeAvatar } from '@/components/welcome-avatar'

/**
 * Renders public-only chrome (smooth scroll, intro loader, mobile bottom bar, welcome avatar)
 * and automatically stays completely unmounted on /admin routes so the back-office remains
 * fully independent from the public site experience.
 */
export function PublicChrome() {
  const pathname = usePathname()
  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <>
      <SmoothScrollProvider />
      <SiteLoader />
      <MobileBottomNav />
      <WelcomeAvatar />
    </>
  )
}
