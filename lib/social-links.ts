import type { SiteLocale } from '@/components/site-architecture'

export type SocialPlatformId = 'instagram' | 'facebook' | 'tiktok' | 'youtube'

export type SocialLinkItem = {
  id: SocialPlatformId
  label: string
  href: string
  handle: string
}

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/espacelayene',
    handle: '@espacelayene',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1Me3NCnes2/?mibextid=wwXIfr',
    handle: 'Espace Layène',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@espace_layene',
    handle: '@espace_layene',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@espacelayene',
    handle: '@espacelayene',
  },
] as const

export const SOCIAL_SAME_AS: string[] = [
  'https://www.instagram.com/espacelayene',
  'https://www.facebook.com/share/1Me3NCnes2/?mibextid=wwXIfr',
  'https://www.tiktok.com/@espace_layene',
  'https://youtube.com/@espacelayene',
]

export const SOCIAL_COPY: Record<
  SiteLocale,
  {
    heading: string
    followLabel: (platform: string) => string
  }
> = {
  FR: {
    heading: 'Nous suivre',
    followLabel: (platform) => `Suivre Espace Layène sur ${platform}`,
  },
  AR: {
    heading: 'تابعنا',
    followLabel: (platform) => `تابع فضاء لايين على ${platform}`,
  },
  WO: {
    heading: 'Topp nu',
    followLabel: (platform) => `Topp Espace Layène ci ${platform}`,
  },
}
