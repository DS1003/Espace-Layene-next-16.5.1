'use client'

import { Fragment, useMemo } from 'react'

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/
const BASMALA_RE =
  /^(?:Au nom d[eu’']\s*(?:Dieu|Allah)\b|BISMILL[ÂA]H|BISMI\s+LAAHI|بسم\s+الله)/i
const FOOTNOTE_LINE_RE = /^\[(\d+)\]\s*(.+)$/
const CLOSING_RE =
  /^(?:Amen\.?|Louanges?\s+à\s+Dieu,\s+Souverain|Que\s+la\s+paix\s+et\s+la\s+bénédiction|Que\s+la\s+bénédiction\s+de\s+Dieu|Paix\s+sur\s+vous\.?|El\s+Hâdj\s+Mouhammad|Ibrahima\s+SAMB|Ababacar\s+Laye\s+BASSE|Cheikh\s+Matar\s+GAYE|Assane\s+NIANG|Mame\s+Libasse\s+Thiaw\s+Laye)/i

function isPredominantlyArabic(text: string): boolean {
  const arabicMatches = text.match(/[\u0600-\u06FF]/g)
  if (!arabicMatches) return false
  const latinMatches = text.match(/[A-Za-zÀ-ÿ]/g)
  return arabicMatches.length >= (latinMatches?.length ?? 0)
}

function isEditorialHeading(para: string): boolean {
  if (para.length < 3 || para.length > 92) return false
  if (isPredominantlyArabic(para)) return false
  if (BASMALA_RE.test(para)) return false
  if (FOOTNOTE_LINE_RE.test(para)) return false
  // Short structural title without sentence-ending period (except numbered headings like "I. Titre" or "1. Titre")
  const endsWithSentencePunct = /[.!?…»]$/.test(para)
  if (/^(?:SOMMAIRE|INTRODUCTION|CONCLUSION|PRÉSENTATION|CHAPITRE\b|PARTIE\b)/i.test(para)) {
    return true
  }
  if (/^(?:[IVX]+\s*[-/.):]\s+|\d+\s*[-/.):]\s+)/.test(para) && para.length <= 86 && !endsWithSentencePunct) {
    return true
  }
  if (!endsWithSentencePunct && para.length <= 64 && !para.includes(',')) {
    // Reject obvious closing lines or stray fragments
    if (/^(?:et|ou|mais|car|donc|or|ni)\s/i.test(para)) return false
    return true
  }
  return false
}

function isStandaloneQuote(para: string): boolean {
  const trimmed = para.trim()
  if (trimmed.length < 48 || trimmed.length > 520) return false
  return (
    (trimmed.startsWith('«') && (trimmed.endsWith('»') || trimmed.endsWith('».'))) ||
    (trimmed.startsWith('(') && trimmed.endsWith(')') && trimmed.length >= 90)
  )
}

/**
 * Renders inline footnote markers like [1] as crisp superscripts.
 */
function renderInlineCitations(text: string) {
  if (!/\[\d+\]/.test(text)) return text
  const tokens = text.split(/(\[\d+\])/g)
  return tokens.map((tok, i) => {
    const match = tok.match(/^\[(\d+)\]$/)
    if (match) {
      return (
        <sup key={i} className="editorial-fn-ref">
          {match[1]}
        </sup>
      )
    }
    return <Fragment key={i}>{tok}</Fragment>
  })
}

type ProseBlock =
  | { kind: 'basmala'; text: string; arabic: boolean }
  | { kind: 'heading'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'arabic'; text: string; centered: boolean }
  | { kind: 'closing'; text: string }
  | { kind: 'paragraph'; text: string; isLead: boolean }

export function EditorialProse({
  preamble,
  preambleLabel,
  notesLabel,
  text,
  fontSize,
  fontFamily = 'serif',
}: {
  preamble?: string
  preambleLabel?: string
  notesLabel?: string
  text: string
  fontSize: 'sm' | 'md' | 'lg'
  fontFamily?: 'serif' | 'sans'
}) {
  const preambleParas = useMemo(
    () =>
      (preamble || '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    [preamble],
  )

  const { blocks, footnotes } = useMemo(() => {
    const rawParas = text
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)

    const parsedBlocks: ProseBlock[] = []
    const parsedNotes: { num: string; body: string }[] = []
    let leadAssigned = false

    rawParas.forEach((para, idx) => {
      // Capture trailing or standalone numbered footnotes [1] ...
      const fnMatch = para.match(FOOTNOTE_LINE_RE)
      if (fnMatch && idx >= Math.floor(rawParas.length * 0.55)) {
        parsedNotes.push({ num: fnMatch[1], body: fnMatch[2].trim() })
        return
      }

      const arabic = isPredominantlyArabic(para)

      // Sacred Basmala opening (within first 3 paragraphs, short invocation)
      if (idx <= 2 && para.length <= 165 && BASMALA_RE.test(para)) {
        parsedBlocks.push({ kind: 'basmala', text: para, arabic })
        return
      }

      if (arabic) {
        parsedBlocks.push({ kind: 'arabic', text: para, centered: para.length <= 140 })
        return
      }

      if (isEditorialHeading(para)) {
        parsedBlocks.push({ kind: 'heading', text: para })
        return
      }

      if (isStandaloneQuote(para)) {
        parsedBlocks.push({ kind: 'quote', text: para })
        return
      }

      // Closing invocation or signature in the final 2 paragraphs
      if (idx >= rawParas.length - 2 && para.length <= 200 && CLOSING_RE.test(para)) {
        parsedBlocks.push({ kind: 'closing', text: para })
        return
      }

      const canBeLead =
        !leadAssigned &&
        para.length >= 140 &&
        /^[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜ]/.test(para) &&
        !para.startsWith('«')
      if (canBeLead) leadAssigned = true

      parsedBlocks.push({ kind: 'paragraph', text: para, isLead: canBeLead })
    })

    return { blocks: parsedBlocks, footnotes: parsedNotes }
  }, [text])

  return (
    <div
      className={`editorial-prose is-size-${fontSize} is-font-${fontFamily}`}
      lang="fr"
    >
      {preambleParas.length > 0 ? (
        <aside className="editorial-preamble" aria-label={preambleLabel}>
          {preambleLabel ? (
            <span className="editorial-preamble-eyebrow">{preambleLabel}</span>
          ) : null}
          {preambleParas.map((para, idx) => (
            <p key={idx}>{renderInlineCitations(para)}</p>
          ))}
        </aside>
      ) : null}

      <div className="editorial-body">
        {blocks.map((block, idx) => {
          if (block.kind === 'basmala') {
            return (
              <div
                key={idx}
                className={`editorial-basmala ${block.arabic ? 'is-arabic' : ''}`}
                dir={block.arabic ? 'rtl' : 'ltr'}
                lang={block.arabic ? 'ar' : 'fr'}
              >
                <span className="editorial-ornament" aria-hidden="true" />
                <p>{block.text}</p>
                <span className="editorial-ornament" aria-hidden="true" />
              </div>
            )
          }

          if (block.kind === 'heading') {
            return (
              <h4 key={idx} className="editorial-subhead">
                {block.text}
              </h4>
            )
          }

          if (block.kind === 'quote') {
            return (
              <blockquote key={idx} className="editorial-quote">
                <p>{renderInlineCitations(block.text)}</p>
              </blockquote>
            )
          }

          if (block.kind === 'arabic') {
            return (
              <p
                key={idx}
                className={`editorial-arabic-block ${block.centered ? 'is-centered' : ''}`}
                dir="rtl"
                lang="ar"
              >
                {block.text}
              </p>
            )
          }

          if (block.kind === 'closing') {
            return (
              <p key={idx} className="editorial-closing">
                {renderInlineCitations(block.text)}
              </p>
            )
          }

          return (
            <p
              key={idx}
              className={`editorial-para ${block.isLead ? 'is-lead-paragraph' : ''}`}
              dir={ARABIC_CHAR_RE.test(block.text) ? 'auto' : 'ltr'}
            >
              {renderInlineCitations(block.text)}
            </p>
          )
        })}
      </div>

      {footnotes.length > 0 ? (
        <footer className="editorial-footnotes">
          {notesLabel ? (
            <span className="editorial-footnotes-title">{notesLabel}</span>
          ) : null}
          <ol>
            {footnotes.map((fn) => (
              <li key={fn.num}>
                <span className="editorial-fn-num">[{fn.num}]</span>
                <span>{fn.body}</span>
              </li>
            ))}
          </ol>
        </footer>
      ) : null}
    </div>
  )
}

export function EditorialPoem({
  text,
  fontSize,
  fontFamily = 'serif',
}: {
  text: string
  fontSize: 'sm' | 'md' | 'lg'
  fontFamily?: 'serif' | 'sans'
}) {
  const { basmala, stanzas } = useMemo(() => {
    const chunks = text
      .split(/\n{2,}/)
      .map((s) => s.trim())
      .filter(Boolean)

    let opening: string | null = null
    let bodyChunks = chunks
    if (chunks.length > 1 && chunks[0].length <= 90 && BASMALA_RE.test(chunks[0])) {
      opening = chunks[0]
      bodyChunks = chunks.slice(1)
    }
    return { basmala: opening, stanzas: bodyChunks }
  }, [text])

  return (
    <div className={`editorial-poem is-size-${fontSize} is-font-${fontFamily}`}>
      {basmala ? (
        <div
          className={`editorial-basmala ${isPredominantlyArabic(basmala) ? 'is-arabic' : ''}`}
          dir={isPredominantlyArabic(basmala) ? 'rtl' : 'ltr'}
        >
          <span className="editorial-ornament" aria-hidden="true" />
          <p>{basmala}</p>
          <span className="editorial-ornament" aria-hidden="true" />
        </div>
      ) : null}

      <div className="editorial-stanzas">
        {stanzas.map((stanza, idx) => {
          const lines = stanza.split('\n')
          const arabicStanza = isPredominantlyArabic(stanza)
          return (
            <div
              key={idx}
              className={`editorial-stanza ${arabicStanza ? 'is-arabic' : ''}`}
              dir={arabicStanza ? 'rtl' : ARABIC_CHAR_RE.test(stanza) ? 'auto' : 'ltr'}
            >
              <span className="editorial-stanza-num" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="editorial-stanza-lines">
                {lines.map((line, lineIdx) => (
                  <Fragment key={lineIdx}>
                    {lineIdx > 0 ? <br /> : null}
                    {line.replace(/'/g, '’')}
                  </Fragment>
                ))}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
