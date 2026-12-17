'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

type MotionRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  scale?: number
}

/**
 * Smooth GPU-composited Framer Motion reveal for images, cards, and block containers.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 22,
  scale = 1,
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

type MotionStaggerProps = {
  children: ReactNode
  className?: string
  id?: string
  stagger?: number
}

/**
 * Staggered container for grids of cards revealed sequentially on scroll.
 */
export function MotionStagger({
  children,
  className,
  id,
  stagger = 0.08,
}: MotionStaggerProps) {
  const prefersReduced = useReducedMotion()

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : stagger,
      },
    },
  }

  return (
    <motion.div
      id={id}
      className={className}
      variants={variants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Individual staggered item inside a MotionStagger container.
 */
export function MotionStaggerItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const prefersReduced = useReducedMotion()

  const itemVariants: Variants = prefersReduced
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.52, ease: EASE_OUT },
        },
      }

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  )
}
