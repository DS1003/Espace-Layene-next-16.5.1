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
        src: '/images/favicon-espace-layene-v3.png',
        sizes: '256x256',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/logo-espace-layene-header.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
