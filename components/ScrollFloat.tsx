'use client'

import React, { Children, useMemo, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

import './ScrollFloat.css'

type ScrollFloatSplit = 'chars' | 'words'

interface ScrollFloatProps {
  children: ReactNode
  id?: string
  containerClassName?: string
  textClassName?: string
  splitBy?: ScrollFloatSplit
  stagger?: number
  delay?: number
  distance?: number
  ease?: string
  fromColor?: string
  effect?: string
  direction?: string
  order?: string
  animationDuration?: number
  scrollStart?: string
  scrollEnd?: string
  stretch?: number
  smoothing?: number
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Framer Motion scroll-triggered floating title reveal with per-word or per-character stagger.
 */
const ScrollFloat: React.FC<ScrollFloatProps> = ({
  children,
  id,
  containerClassName = '',
  textClassName = '',
  splitBy = 'chars',
  stagger = 0.022,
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

  const pieceVariants: Variants = prefersReduced
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.52,
            ease: EASE_OUT,
          },
        },
      }

  return (
    <motion.h2
      id={id}
      className={`scroll-float scroll-float--open ${containerClassName}`.trim()}
      variants={containerVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {text !== null && <span className="scroll-float-sr">{text}</span>}
      <span
        className={`scroll-float-text ${textClassName}`.trim()}
        aria-hidden={text !== null ? true : undefined}
      >
        {words
          ? words.map((segment, wordIndex) =>
              segment.trim() === '' ? (
                segment
              ) : (
                <span className="scroll-float-word" key={wordIndex}>
                  {splitBy === 'chars' ? (
                    Array.from(segment).map((char, charIndex) => (
                      <motion.span
                        className="scroll-float-char"
                        key={charIndex}
                        variants={pieceVariants}
                      >
                        {char}
                      </motion.span>
                    ))
                  ) : (
                    <motion.span className="scroll-float-char" variants={pieceVariants}>
                      {segment}
                    </motion.span>
                  )}
                </span>
              ),
            )
          : children}
      </span>
    </motion.h2>
  )
}

export default ScrollFloat
