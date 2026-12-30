'use client'

import React, { Children, useMemo, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

import './ScrollReveal.css'

interface ScrollRevealProps {
  children: ReactNode
  as?: 'h2' | 'h3' | 'p' | 'div'
  id?: string
  containerClassName?: string
  textClassName?: string
  stagger?: number
  duration?: number
  baseOpacity?: number
  baseOffset?: number
  enableBlur?: boolean
  blurStrength?: number
  delay?: number
  splitBy?: 'words' | 'chars' | 'lines'
  effect?: string
  mode?: string
  highlightColor?: string
  baseRotation?: number
  smoothing?: number
  rotationEnd?: string
  wordAnimationEnd?: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Framer Motion scroll-triggered text reveal with smooth opacity, lift, and optional blur.
 */
const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  as = 'p',
  id,
  containerClassName = '',
  textClassName = '',
  stagger = 0.018,
  duration = 0.52,
  baseOpacity = 0,
  baseOffset = 12,
  enableBlur = true,
  blurStrength = 4,
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion()

  const text = useMemo(() => {
    const parts = Children.toArray(children)
    return parts.every((part) => typeof part === 'string' || typeof part === 'number')
      ? parts.join('')
      : null
  }, [children])

  const words = useMemo(() => {
    if (text === null) return null
    return text.split(/(\s+)/)
  }, [text])

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : stagger,
        delayChildren: delay,
      },
    },
  }

  const wordVariants: Variants = prefersReduced
    ? {
        hidden: { opacity: 1, y: 0, filter: 'blur(0px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
      }
    : {
        hidden: {
          opacity: baseOpacity,
          y: baseOffset,
          filter: enableBlur ? `blur(${blurStrength}px)` : 'blur(0px)',
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration,
            ease: EASE_OUT,
          },
        },
      }

  const MotionTag =
    as === 'h2'
      ? motion.h2
      : as === 'h3'
        ? motion.h3
        : as === 'div'
          ? motion.div
          : motion.p

  return (
    <MotionTag
      id={id}
      className={`scroll-reveal ${containerClassName}`.trim()}
      variants={containerVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      {text !== null && <span className="scroll-reveal-sr">{text}</span>}
      <span
        className={`scroll-reveal-text ${textClassName}`.trim()}
        aria-hidden={text !== null ? true : undefined}
      >
        {words
          ? words.map((segment, index) =>
              segment.trim() === '' ? (
                segment
              ) : (
                <span className="scroll-reveal-word" key={index}>
                  <motion.span className="scroll-reveal-piece" variants={wordVariants}>
                    {segment}
                  </motion.span>
                </span>
              ),
            )
          : children}
      </span>
    </MotionTag>
  )
}

export default ScrollReveal
