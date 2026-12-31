import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Espace Layène — Vitrine du Mahdi et du Messie (PSE)',
    short_name: 'Espace Layène',
    description:
      'Mémoire, histoire, enseignements de Seydina Limamou Lahi (PSL), bibliothèque, poésies, horaires de prière et actualités de la communauté layène.',
    start_url: '/',
    display: 'standalone',
    background_color: '#072E49',
    theme_color: '#0E5585',
    lang: 'fr',
    icons: [
      {
        src: '/images/favicon-48.png',
        sizes: '48x48',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/favicon-96.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/favicon-144.png',
        sizes: '144x144',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/favicon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
