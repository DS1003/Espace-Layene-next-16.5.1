'use client'

import ReactDOM from 'react-dom'

const CRITICAL_FONTS = [
  '/fonts/font-11.woff2', // Montserrat 600/700/800 (latin)
  '/fonts/font-19.woff2', // Poppins 400 (latin)
  '/fonts/font-22.woff2', // Poppins 500 (latin)
  '/fonts/font-25.woff2', // Poppins 600 (latin)
  '/fonts/font-28.woff2', // Poppins 700 (latin)
] as const

/**
 * Emits high-priority preload hints for critical above-the-fold WOFF2 webfonts
 * using React 19 / Next.js 16 native ReactDOM.preload API.
 */
export function PreloadResources() {
  for (const href of CRITICAL_FONTS) {
    ReactDOM.preload(href, {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    })
  }
  return null
}
