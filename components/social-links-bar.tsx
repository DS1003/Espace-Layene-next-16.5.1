'use client'

import Facebook from 'reicon-react/icons/Facebook'
import Instagram from 'reicon-react/icons/Instagram'
import Tiktok from 'reicon-react/icons/Tiktok'
import Youtube from 'reicon-react/icons/Youtube'
import type { IconComponent } from 'reicon-react/createIcon'
import type { SiteLocale } from '@/components/site-architecture'
import {
  SOCIAL_COPY,
  SOCIAL_LINKS,
  type SocialPlatformId,
} from '@/lib/social-links'

const SOCIAL_ICON_MAP: Record<SocialPlatformId, IconComponent> = {
  instagram: Instagram,
  facebook: Facebook,
  tiktok: Tiktok,
  youtube: Youtube,
}

export function SocialLinksBar({
  locale,
  variant = 'footer',
}: {
  locale: SiteLocale
  variant?: 'footer' | 'contact'
}) {
  const copy = SOCIAL_COPY[locale]

  return (
    <div
      className={`social-links social-links--${variant}`}
      role="group"
      aria-label={copy.heading}
    >
      {variant === 'contact' ? (
        <span className="social-links-heading">{copy.heading}</span>
      ) : null}
      <div className="social-links-row">
        {SOCIAL_LINKS.map((item) => {
          const Icon = SOCIAL_ICON_MAP[item.id]
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link-btn"
              aria-label={copy.followLabel(item.label)}
              title={item.label}
            >
              <Icon size={variant === 'footer' ? 18 : 17} aria-hidden="true" />
              {variant === 'contact' ? <span>{item.label}</span> : null}
            </a>
          )
        })}
      </div>
    </div>
  )
}
