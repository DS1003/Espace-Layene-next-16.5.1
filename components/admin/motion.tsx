'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export const ADM_EASE = [0.22, 1, 0.36, 1] as const

export function AdmStagger({
  children,
  className = '',
  stagger = 0.045,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
}) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function AdmStaggerItem({
  children,
  className = '',
  y = 10,
}: {
  children: ReactNode
  className?: string
  y?: number
}) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: ADM_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function AdmReveal({
  children,
  className = '',
  delay = 0,
  y = 10,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: ADM_EASE }}
    >
      {children}
    </motion.div>
  )
}
