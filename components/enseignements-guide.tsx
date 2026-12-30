'use client'

import '@/app/styles/subpages.css'
import { useEffect, useMemo, useRef, useState } from 'react'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import BookOpen from 'reicon-react/icons/BookOpen'
import Check from 'reicon-react/icons/Check'
import CheckCircle from 'reicon-react/icons/CheckCircle'
import ChevronDown from 'reicon-react/icons/ChevronDown'
import Copy from 'reicon-react/icons/Copy'
import DocumentText from 'reicon-react/icons/DocumentText'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import Minus from 'reicon-react/icons/Minus'
import Plus from 'reicon-react/icons/Plus'
import RotateLeft from 'reicon-react/icons/RotateLeft'
import Search from 'reicon-react/icons/Search'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import X from 'reicon-react/icons/X'
import type { SiteLocale } from '@/components/site-architecture'
import type {
  BiblioEnseignement,
  DayRef,
  EnseignementCategory,
  GuideBlock,
  InvocationBlock,
  PrayerHourRef,
  PrayerRakkaSpec,
  RitualStepItem,
  SurahItem,
  TasbihStep,
} from '@/lib/bibliotheque-content'

type ScriptMode = 'both' | 'ar' | 'ph'

type GuideUiStrings = {
  modeLabel: string
  modeBoth: string
  modeAr: string
  modePh: string
  copy: string
  copied: string
  copyChapter: string
  reset: string
  progress: string
  tocButton: string
  tocTitle: string
  close: string
  searchPlaceholder: string
  noResults: string
  prevChapter: string
  nextChapter: string
  textSizeLabel: string
  decreaseText: string
  increaseText: string
  selectHour: string
  selectDay: string
  intentionPreview: string
  referenceTable: string
  hoursLabel: string
  daysLabel: string
  tapToCount: string
  completed: string
  undoOne: string
  undoOneAria: string
  nextStep: string
  allPrayers: string
  obligatoryPrayers: string
  chafaWitr: string
  supererogatory: string
  witrVersesLabel: string
  versesCount: string
  salatLabel: string
  viewSurahText: string
  quickJump: string
}

const GUIDE_UI: Record<SiteLocale, GuideUiStrings> = {
  FR: {
    modeLabel: 'Affichage des invocations',
    modeBoth: 'AR · PH',
    modeAr: 'Arabe',
    modePh: 'Phon.',
    copy: 'Copier',
    copied: 'Copié',
    copyChapter: 'Copier',
    reset: 'Réinitialiser',
    progress: 'étapes cochées',
    tocButton: 'Sommaire',
    tocTitle: 'Choisir un chapitre',
    close: 'Fermer',
    searchPlaceholder: 'Rechercher (ex. njapp, janaba, roukko, tassab, fatiha…)',
    noResults: 'Aucun chapitre ne correspond à votre recherche.',
    prevChapter: 'Chapitre précédent',
    nextChapter: 'Chapitre suivant',
    textSizeLabel: 'Taille du texte',
    decreaseText: 'Réduire la taille',
    increaseText: 'Agrandir la taille',
    selectHour: 'Heure de prière',
    selectDay: 'Jour de la semaine',
    intentionPreview: 'Intention à réciter',
    referenceTable: 'Tableau de référence (heures & jours)',
    hoursLabel: 'Heures de prière',
    daysLabel: 'Jours',
    tapToCount: 'Toucher pour compter',
    completed: 'Terminé',
    undoOne: '-1',
    undoOneAria: 'Retirer 1 au compteur',
    nextStep: 'Étape suivante',
    allPrayers: 'Toutes',
    obligatoryPrayers: 'Obligatoires (5)',
    chafaWitr: 'Chafa & Witr',
    supererogatory: 'Surérogatoires',
    witrVersesLabel: 'Versets coraniques du Witr (arabe & phonétique)',
    versesCount: 'versets',
    salatLabel: 'Prière sur le Prophète (PSL)',
    viewSurahText: 'Voir le texte complet',
    quickJump: 'Accès rapide',
  },
  AR: {
    modeLabel: 'عرض الأذكار',
    modeBoth: 'عربي · صوتي',
    modeAr: 'عربي',
    modePh: 'صوتي',
    copy: 'نسخ',
    copied: 'تم النسخ',
    copyChapter: 'نسخ',
    reset: 'إعادة ضبط',
    progress: 'خطوات مكتملة',
    tocButton: 'الفهرس',
    tocTitle: 'اختر فصلاً',
    close: 'إغلاق',
    searchPlaceholder: 'ابحث (وضوء، غسل، صلاة، تسبيح، فاتحة…)',
    noResults: 'لا يوجد فصل مطابق لبحثك.',
    prevChapter: 'الفصل السابق',
    nextChapter: 'الفصل التالي',
    textSizeLabel: 'حجم الخط',
    decreaseText: 'تصغير الخط',
    increaseText: 'تكبير الخط',
    selectHour: 'وقت الصلاة',
    selectDay: 'يوم الأسبوع',
    intentionPreview: 'صيغة النية',
    referenceTable: 'جدول المرجع (الأوقات والأيام)',
    hoursLabel: 'أوقات الصلاة',
    daysLabel: 'الأيام',
    tapToCount: 'اضغط للعدّ',
    completed: 'مكتمل',
    undoOne: '-1',
    undoOneAria: 'إنقاص 1 من العدّاد',
    nextStep: 'الخطوة التالية',
    allPrayers: 'الكل',
    obligatoryPrayers: 'الفرائض (5)',
    chafaWitr: 'الشفع والوتر',
    supererogatory: 'النوافل',
    witrVersesLabel: 'آيات الوتر القرآنية (عربي وصوتي)',
    versesCount: 'آيات',
    salatLabel: 'الصلاة على النبي ﷺ',
    viewSurahText: 'عرض النص الكامل',
    quickJump: 'انتقال سريع',
  },
  WO: {
    modeLabel: 'Wone ñaan yi',
    modeBoth: 'AR · PH',
    modeAr: 'Araab',
    modePh: 'Fonetik',
    copy: 'Duppi',
    copied: 'Duppi na',
    copyChapter: 'Duppi',
    reset: 'Tambaliwaat',
    progress: 'jëf yu jeex',
    tocButton: 'Pàcc yi',
    tocTitle: 'Tànnal benn pàcc',
    close: 'Tëj',
    searchPlaceholder: 'Seet (njàpp, janaba, roukko, tassab, fatiha…)',
    noResults: 'Amul pàcc bu méngoo ak sa seet.',
    prevChapter: 'Pàcc bi jiitu',
    nextChapter: 'Pàcc bi ci topp',
    textSizeLabel: 'Dayoo mbind mi',
    decreaseText: 'Wàññi dayoo mbind mi',
    increaseText: 'Yokku dayoo mbind mi',
    selectHour: 'Waxtu julli',
    selectDay: 'Bés bi',
    intentionPreview: 'Nitté gi nga war a wax',
    referenceTable: 'Xamle (waxtu yi ak bés yi)',
    hoursLabel: 'Waxtuy julli',
    daysLabel: 'Bés yi',
    tapToCount: 'Bësal ngir waññ',
    completed: 'Jeex na',
    undoOne: '-1',
    undoOneAria: 'Wàññi 1 ci compteur bi',
    nextStep: 'Jëf ji ci topp',
    allPrayers: 'Yépp',
    obligatoryPrayers: 'Farata (5)',
    chafaWitr: 'Chafa & Witr',
    supererogatory: 'Nafila yi',
    witrVersesLabel: 'Aayay Witr yi (araab & fonetik)',
    versesCount: 'aaya',
    salatLabel: 'Julli ci Yonent bi (PSL)',
    viewSurahText: 'Seet mbind mi lépp',
    quickJump: 'Dem ci gaawaay',
  },
}

const JS_DAY_TO_ID = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
]

function serializeChapterText(chapter: BiblioEnseignement): string {
  const parts: string[] = [chapter.title, chapter.subtitle]
  for (const block of chapter.blocks) {
    switch (block.kind) {
      case 'heading':
        parts.push(`\n## ${block.text}`)
        if (block.subtitle) parts.push(block.subtitle)
        break
      case 'steps':
        if (block.title) parts.push(`\n${block.title}`)
        block.items.forEach((it, idx) => {
          const suffix = it.repeatLabel ? ` (${it.repeatLabel})` : ''
          parts.push(`${idx + 1}. ${it.text}${suffix}`)
        })
        break
      case 'invocation':
        if (block.item.label) parts.push(`\n${block.item.label}`)
        if (block.item.note) parts.push(block.item.note)
        if (block.item.arabic) parts.push(block.item.arabic)
        parts.push(block.item.phonetic)
        break
      case 'invocations':
        if (block.title) parts.push(`\n${block.title}`)
        for (const it of block.items) {
          const rep = it.repeatLabel ? ` (${it.repeatLabel})` : ''
          if (it.label) parts.push(`${it.label}${rep}`)
          if (it.arabic) parts.push(it.arabic)
          parts.push(it.phonetic)
        }
        break
      case 'note':
        if (block.title) parts.push(`\n${block.title}`)
        parts.push(block.text)
        break
      case 'quote':
        parts.push(`\n${block.text}`)
        if (block.author) parts.push(`— ${block.author}`)
        break
      case 'list':
        parts.push(`\n${block.title}`)
        for (const it of block.items) parts.push(`- ${it}`)
        break
      case 'recitation-badges':
        if (block.title) parts.push(`\n${block.title}`)
        for (const it of block.items) parts.push(`- ${it.label} (${it.count})`)
        break
      case 'tasbih':
        parts.push(`\n${block.title}`)
        if (block.intro) parts.push(block.intro)
        for (const s of block.steps) {
          parts.push(`- ${s.label} (${s.target}×): ${s.phonetic}`)
          if (s.arabic) parts.push(s.arabic)
        }
        if (block.closing) {
          if (block.closing.arabic) parts.push(block.closing.arabic)
          parts.push(block.closing.phonetic)
        }
        break
      case 'prayer-schedules':
        for (const p of block.prayers) {
          parts.push(`\n${p.name}`)
          for (const r of p.rakkas) parts.push(`- ${r.label}: ${r.recitation}`)
          if (p.verses) {
            for (const v of p.verses) {
              parts.push(`\n${v.ref}\n${v.arabic}\n${v.phonetic}`)
            }
          }
        }
        break
      case 'surah-browser':
        for (const s of block.surahs) {
          parts.push(`\n${s.number ? `Sourate ${s.number} : ` : ''}${s.name}`)
          if (s.basmala) parts.push(s.basmala)
          if (s.verses) s.verses.forEach((v, idx) => parts.push(`${idx + 1}. ${v}`))
          if (s.arabic) parts.push(s.arabic)
          if (s.phonetic) parts.push(s.phonetic)
        }
        break
      case 'intention-builder':
        parts.push('\nNawaytou çalâta waqta... Lil Lâhi ta’âlâ wa li rasoûlihi yawma...')
        break
    }
  }
  return parts.join('\n')
}

function useCopyState() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      window.setTimeout(() => {
        setCopiedKey((cur) => (cur === key ? null : cur))
      }, 2000)
    } catch {
      // Clipboard blocked
    }
  }
  return { copiedKey, copy }
}

function InvocationCard({
  item,
  scriptMode,
  ui,
  copiedKey,
  onCopy,
}: {
  item: InvocationBlock
  scriptMode: ScriptMode
  ui: GuideUiStrings
  copiedKey: string | null
  onCopy: (key: string, text: string) => void
}) {
  const showArabic = Boolean(item.arabic) && (scriptMode === 'both' || scriptMode === 'ar')
  const showPhonetic = scriptMode === 'both' || scriptMode === 'ph' || !item.arabic
  const isCopied = copiedKey === item.id

  const copyPayload = item.arabic ? `${item.arabic}\n${item.phonetic}` : item.phonetic

  return (
    <div className="ens-invoc-card">
      <div className="ens-invoc-head">
        <div className="ens-invoc-meta">
          {item.label ? <span className="ens-invoc-label">{item.label}</span> : null}
          {item.repeatLabel ? <span className="ens-count-badge">{item.repeatLabel}</span> : null}
        </div>
        <button
          type="button"
          className={`ens-mini-copy ${isCopied ? 'is-copied' : ''}`}
          onClick={() => onCopy(item.id, copyPayload)}
          aria-label={`${ui.copy} ${item.label ?? ''}`.trim()}
        >
          {isCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
          <span>{isCopied ? ui.copied : ui.copy}</span>
        </button>
      </div>

      {item.note ? <p className="ens-invoc-note">{item.note}</p> : null}

      {showArabic && item.arabic ? (
        <div className="ens-arabic-text" dir="rtl" lang="ar">
          {item.arabic.split(/\n{2,}/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      ) : null}

      {showArabic && showPhonetic ? <div className="ens-invoc-divider" aria-hidden="true" /> : null}

      {showPhonetic ? (
        <div className="ens-phonetic-text" dir="ltr" lang="fr">
          {item.phonetic.split(/\n{2,}/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function readStoredJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeStoredJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable or quota exceeded
  }
}

function RitualChecklist({
  storageKey,
  title,
  items,
  checklist,
  ui,
}: {
  storageKey: string
  title?: string
  items: RitualStepItem[]
  checklist?: boolean
  ui: GuideUiStrings
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!checklist) return
    const raf = window.requestAnimationFrame(() => {
      const saved = readStoredJson<Record<string, boolean>>(storageKey)
      if (saved && typeof saved === 'object') setChecked(saved)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [checklist, storageKey])

  const toggle = (id: string) => {
    if (!checklist) return
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      writeStoredJson(storageKey, next)
      return next
    })
  }

  const resetAll = () => {
    setChecked({})
    writeStoredJson(storageKey, {})
  }

  const doneCount = items.filter((it) => checked[it.id]).length

  return (
    <div className="ens-steps-wrap">
      {title || checklist ? (
        <div className="ens-steps-head">
          {title ? <h5 className="ens-steps-title">{title}</h5> : <span />}
          {checklist ? (
            <div className="ens-steps-progress-row">
              <span className="ens-steps-progress-label">
                {doneCount}/{items.length} {ui.progress}
              </span>
              {doneCount > 0 ? (
                <button
                  type="button"
                  className="ens-text-action"
                  onClick={resetAll}
                >
                  <RotateLeft size={12} aria-hidden="true" />
                  <span>{ui.reset}</span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {checklist ? (
        <div className="ens-progress-track" aria-hidden="true">
          <div
            className="ens-progress-fill"
            style={{ width: `${items.length > 0 ? (doneCount / items.length) * 100 : 0}%` }}
          />
        </div>
      ) : null}

      <ol className="ens-steps-list">
        {items.map((item, idx) => {
          const isDone = Boolean(checked[item.id])
          const Inner = (
            <>
              <span className={`ens-step-marker ${isDone ? 'is-done' : ''}`} aria-hidden="true">
                {checklist && isDone ? (
                  <Check size={14} />
                ) : (
                  String(idx + 1)
                )}
              </span>
              <span className="ens-step-text">{item.text}</span>
              {item.repeatLabel ? (
                <span className="ens-count-badge is-step">{item.repeatLabel}</span>
              ) : null}
            </>
          )
          return (
            <li key={item.id}>
              {checklist ? (
                <button
                  type="button"
                  className={`ens-step-row is-interactive ${isDone ? 'is-done' : ''}`}
                  aria-pressed={isDone}
                  onClick={() => toggle(item.id)}
                >
                  {Inner}
                </button>
              ) : (
                <div className="ens-step-row">{Inner}</div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function IntentionBuilder({
  hours,
  days,
  scriptMode,
  ui,
  copiedKey,
  onCopy,
}: {
  hours: PrayerHourRef[]
  days: DayRef[]
  scriptMode: ScriptMode
  ui: GuideUiStrings
  copiedKey: string | null
  onCopy: (key: string, text: string) => void
}) {
  const [selectedHourId, setSelectedHourId] = useState(hours[0]?.id ?? 'souba')
  const [selectedDayId, setSelectedDayId] = useState(days[0]?.id ?? 'dimanche')
  const [showTable, setShowTable] = useState(false)

  useEffect(() => {
    const todayId = JS_DAY_TO_ID[new Date().getDay()]
    if (days.some((d) => d.id === todayId)) {
      const raf = window.requestAnimationFrame(() => setSelectedDayId(todayId))
      return () => window.cancelAnimationFrame(raf)
    }
  }, [days])

  const activeHour = hours.find((h) => h.id === selectedHourId) ?? hours[0]
  const activeDay = days.find((d) => d.id === selectedDayId) ?? days[0]

  const arabicText = `نَوَيْتُ صَلَاةَ وَقْتَ ${activeHour.arabic} لِلَّهِ تَعَالَى وَلِرَسُولِهِ يَوْمَ ${activeDay.arabic}`
  const phoneticText = `Nawaytou çalâta waqta ${activeHour.translit} ; Lil Lâhi ta’âlâ wa li rasoûlihi yawma ${activeDay.translit}.`

  const showArabic = scriptMode === 'both' || scriptMode === 'ar'
  const showPhonetic = scriptMode === 'both' || scriptMode === 'ph'
  const copyId = 'intention-live'
  const isCopied = copiedKey === copyId

  return (
    <div className="ens-intention-box">
      <div className="ens-intention-controls">
        <div className="ens-selector-group">
          <span className="ens-selector-label">{ui.selectHour}</span>
          <div className="ens-chip-grid" role="group" aria-label={ui.selectHour}>
            {hours.map((h) => (
              <button
                key={h.id}
                type="button"
                className={`ens-select-chip ${selectedHourId === h.id ? 'is-active' : ''}`}
                aria-pressed={selectedHourId === h.id}
                onClick={() => setSelectedHourId(h.id)}
              >
                {h.wolof}
              </button>
            ))}
          </div>
        </div>

        <div className="ens-selector-group">
          <span className="ens-selector-label">{ui.selectDay}</span>
          <div className="ens-chip-grid" role="group" aria-label={ui.selectDay}>
            {days.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`ens-select-chip ${selectedDayId === d.id ? 'is-active' : ''}`}
                aria-pressed={selectedDayId === d.id}
                onClick={() => setSelectedDayId(d.id)}
              >
                {d.french}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="ens-invoc-card is-live">
        <div className="ens-invoc-head">
          <div className="ens-invoc-meta">
            <span className="ens-invoc-label">{ui.intentionPreview}</span>
            <span className="ens-count-badge">
              {activeHour.wolof} · {activeDay.french}
            </span>
          </div>
          <button
            type="button"
            className={`ens-mini-copy ${isCopied ? 'is-copied' : ''}`}
            onClick={() => onCopy(copyId, `${arabicText}\n${phoneticText}`)}
          >
            {isCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            <span>{isCopied ? ui.copied : ui.copy}</span>
          </button>
        </div>

        {showArabic ? (
          <p className="ens-arabic-text is-live" dir="rtl" lang="ar">
            {arabicText}
          </p>
        ) : null}

        {showArabic && showPhonetic ? <div className="ens-invoc-divider" aria-hidden="true" /> : null}

        {showPhonetic ? (
          <p className="ens-phonetic-text" dir="ltr" lang="fr">
            {phoneticText}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        className="ens-collapse-toggle"
        aria-expanded={showTable}
        onClick={() => setShowTable((prev) => !prev)}
      >
        <span>{ui.referenceTable}</span>
        <ChevronDown
          size={15}
          className={`ens-collapse-chevron ${showTable ? 'is-open' : ''}`}
          aria-hidden="true"
        />
      </button>

      {showTable ? (
        <div className="ens-ref-tables">
          <div>
            <h6>{ui.hoursLabel}</h6>
            <div className="ens-ref-list">
              {hours.map((h) => (
                <div key={h.id} className="ens-ref-row">
                  <strong>{h.wolof}</strong>
                  <span>{h.translit}</span>
                  <span className="ens-ref-ar" dir="rtl" lang="ar">
                    {h.arabic}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h6>{ui.daysLabel}</h6>
            <div className="ens-ref-list">
              {days.map((d) => (
                <div key={d.id} className="ens-ref-row">
                  <strong>{d.french}</strong>
                  <span>{d.translit}</span>
                  <span className="ens-ref-ar" dir="rtl" lang="ar">
                    {d.arabic}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function TasbihCounter({
  storageKey,
  title,
  intro,
  steps,
  closing,
  scriptMode,
  ui,
  copiedKey,
  onCopy,
  onJumpToChapter,
}: {
  storageKey: string
  title: string
  intro?: string
  steps: TasbihStep[]
  closing?: InvocationBlock
  scriptMode: ScriptMode
  ui: GuideUiStrings
  copiedKey: string | null
  onCopy: (key: string, text: string) => void
  onJumpToChapter: (chapterId: string) => void
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [counts, setCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const saved = readStoredJson<Record<string, number>>(storageKey)
      if (saved && typeof saved === 'object') setCounts(saved)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [storageKey])

  const activeStep = steps[activeIdx] ?? steps[0]
  const currentCount = counts[activeStep.id] ?? 0
  const isDone = currentCount >= activeStep.target
  const pct = Math.min(100, (currentCount / activeStep.target) * 100)

  const increment = () => {
    setCounts((prev) => {
      const next = { ...prev, [activeStep.id]: (prev[activeStep.id] ?? 0) + 1 }
      writeStoredJson(storageKey, next)
      return next
    })
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(10)
    }
  }

  const decrement = () => {
    setCounts((prev) => {
      const cur = prev[activeStep.id] ?? 0
      const next = { ...prev, [activeStep.id]: Math.max(0, cur - 1) }
      writeStoredJson(storageKey, next)
      return next
    })
  }

  const resetActive = () => {
    setCounts((prev) => {
      const next = { ...prev, [activeStep.id]: 0 }
      writeStoredJson(storageKey, next)
      return next
    })
  }

  const showArabic = Boolean(activeStep.arabic) && (scriptMode === 'both' || scriptMode === 'ar')
  const showPhonetic = scriptMode === 'both' || scriptMode === 'ph' || !activeStep.arabic
  const hasSurahLink =
    /f[aâ]tiha/i.test(activeStep.phonetic) && !activeStep.arabic && steps.length >= 4

  return (
    <div className="ens-tasbih-card">
      <div className="ens-tasbih-head">
        <h5>{title}</h5>
        {intro ? <p>{intro}</p> : null}
      </div>

      <div className="ens-tasbih-steps" data-lenis-prevent>
        {steps.map((s, idx) => {
          const val = counts[s.id] ?? 0
          const stepDone = val >= s.target
          const active = idx === activeIdx
          return (
            <button
              key={s.id}
              type="button"
              className={`ens-tasbih-step-pill ${active ? 'is-active' : ''} ${
                stepDone ? 'is-done' : ''
              }`}
              onClick={() => setActiveIdx(idx)}
            >
              <span>
                {idx + 1}. {s.target}×
              </span>
              {stepDone ? <Check size={12} aria-hidden="true" /> : null}
            </button>
          )
        })}
      </div>

      <div className="ens-tasbih-stage">
        <div className="ens-tasbih-label-row">
          <span className="ens-tasbih-step-label">{activeStep.label}</span>
          <span className={`ens-count-badge ${isDone ? 'is-done' : ''}`}>
            {isDone ? ui.completed : `${activeStep.target}×`}
          </span>
        </div>

        {showArabic && activeStep.arabic ? (
          <p className="ens-tasbih-ar" dir="rtl" lang="ar">
            {activeStep.arabic}
          </p>
        ) : null}

        {showPhonetic ? (
          <p className="ens-tasbih-ph" dir="ltr" lang="fr">
            {activeStep.phonetic}
          </p>
        ) : null}

        {hasSurahLink ? (
          <button
            type="button"
            className="ens-text-action is-light"
            onClick={() => onJumpToChapter('sourates-salat')}
          >
            <BookOpen size={13} aria-hidden="true" />
            <span>{ui.viewSurahText}</span>
          </button>
        ) : null}

        <div className="ens-tasbih-counter-area">
          <div className="ens-tasbih-readout" aria-live="polite">
            <strong>{currentCount.toLocaleString('fr-FR')}</strong>
            <span>/ {activeStep.target.toLocaleString('fr-FR')}</span>
          </div>

          <div className="ens-tasbih-bar" aria-hidden="true">
            <div
              className={`ens-tasbih-bar-fill ${isDone ? 'is-done' : ''}`}
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="ens-tasbih-actions">
            <button
              type="button"
              className={`ens-tasbih-tap-btn ${isDone ? 'is-done' : ''}`}
              onClick={increment}
            >
              {isDone ? (
                <>
                  <CheckCircle size={18} aria-hidden="true" />
                  <span>
                    {ui.completed} (+1)
                  </span>
                </>
              ) : (
                <>
                  <Plus size={18} aria-hidden="true" />
                  <span>{ui.tapToCount}</span>
                </>
              )}
            </button>

            <div className="ens-tasbih-sub-actions">
              <button
                type="button"
                className="ens-tasbih-ghost-btn"
                onClick={decrement}
                disabled={currentCount === 0}
                aria-label={ui.undoOneAria}
              >
                {ui.undoOne}
              </button>
              <button
                type="button"
                className="ens-tasbih-ghost-btn"
                onClick={resetActive}
                disabled={currentCount === 0}
              >
                <RotateLeft size={14} aria-hidden="true" />
                <span>{ui.reset}</span>
              </button>
              {activeIdx < steps.length - 1 ? (
                <button
                  type="button"
                  className={`ens-tasbih-ghost-btn ${isDone ? 'is-highlight' : ''}`}
                  onClick={() => setActiveIdx((i) => Math.min(steps.length - 1, i + 1))}
                >
                  <span>{ui.nextStep}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {closing ? (
        <div className="ens-tasbih-closing">
          <InvocationCard
            item={closing}
            scriptMode={scriptMode}
            ui={ui}
            copiedKey={copiedKey}
            onCopy={onCopy}
          />
        </div>
      ) : null}
    </div>
  )
}

function PrayerSchedulesView({
  prayers,
  scriptMode,
  ui,
  copiedKey,
  onCopy,
}: {
  prayers: PrayerRakkaSpec[]
  scriptMode: ScriptMode
  ui: GuideUiStrings
  copiedKey: string | null
  onCopy: (key: string, text: string) => void
}) {
  const [groupFilter, setGroupFilter] = useState<'all' | 'obligatoire' | 'chafa-witr' | 'surerogatoire'>('all')
  const [witrOpen, setWitrOpen] = useState(true)

  const filtered = prayers.filter((p) => groupFilter === 'all' || p.group === groupFilter)

  return (
    <div id="prieres-programme" className="ens-prayers-wrap">
      <div className="ens-subfilter-row" role="tablist">
        {(
          [
            ['all', ui.allPrayers],
            ['obligatoire', ui.obligatoryPrayers],
            ['chafa-witr', ui.chafaWitr],
            ['surerogatoire', ui.supererogatory],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={groupFilter === key}
            className={`ens-select-chip ${groupFilter === key ? 'is-active' : ''}`}
            onClick={() => setGroupFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="ens-prayers-grid">
        {filtered.map((prayer) => (
          <article
            key={prayer.id}
            className={`ens-prayer-card ${prayer.verses ? 'is-wide' : ''}`}
          >
            <header className="ens-prayer-card-head">
              <h5>{prayer.name}</h5>
              {prayer.timing ? <span className="ens-count-badge">{prayer.timing}</span> : null}
            </header>

            <ul className="ens-rakka-list">
              {prayer.rakkas.map((r, i) => (
                <li key={i} className="ens-rakka-row">
                  <span className="ens-rakka-label">{r.label}</span>
                  <span className="ens-rakka-recitation">{r.recitation}</span>
                </li>
              ))}
            </ul>

            {prayer.verses && prayer.verses.length > 0 ? (
              <div className="ens-witr-verses">
                <button
                  type="button"
                  className="ens-collapse-toggle"
                  aria-expanded={witrOpen}
                  onClick={() => setWitrOpen((v) => !v)}
                >
                  <span>{ui.witrVersesLabel}</span>
                  <ChevronDown
                    size={15}
                    className={`ens-collapse-chevron ${witrOpen ? 'is-open' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {witrOpen ? (
                  <div className="ens-witr-verses-list">
                    {prayer.verses.map((v) => (
                      <InvocationCard
                        key={v.id}
                        item={{
                          id: v.id,
                          label: v.ref,
                          arabic: v.arabic,
                          phonetic: v.phonetic,
                        }}
                        scriptMode={scriptMode}
                        ui={ui}
                        copiedKey={copiedKey}
                        onCopy={onCopy}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  )
}

function SurahBrowser({
  surahs,
  scriptMode,
  ui,
  copiedKey,
  onCopy,
}: {
  surahs: SurahItem[]
  scriptMode: ScriptMode
  ui: GuideUiStrings
  copiedKey: string | null
  onCopy: (key: string, text: string) => void
}) {
  const [openId, setOpenId] = useState<string>(surahs[0]?.id ?? '')

  return (
    <div className="ens-surah-wrap">
      <div className="ens-surah-pills" data-lenis-prevent>
        {surahs.map((s) => {
          const active = openId === s.id
          return (
            <button
              key={s.id}
              type="button"
              className={`ens-select-chip ${active ? 'is-active' : ''}`}
              onClick={() => {
                setOpenId(s.id)
                const el = document.getElementById(`ens-surah-${s.id}`)
                el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
              }}
            >
              {s.number ? `${s.number}. ` : ''}
              {s.name}
            </button>
          )
        })}
      </div>

      <div className="ens-surah-list">
        {surahs.map((s) => {
          const isOpen = openId === s.id
          const isCopied = copiedKey === `surah-${s.id}`
          const copyPayload =
            s.kind === 'salat'
              ? `${s.name}\n\n${s.arabic ?? ''}\n\n${s.phonetic ?? ''}`
              : [
                  `${s.number ? `Sourate ${s.number} : ` : ''}${s.name}`,
                  s.basmala ?? '',
                  ...(s.verses ?? []).map((v, i) => `${i + 1}. ${v}`),
                ]
                  .filter(Boolean)
                  .join('\n')

          const showArabic = Boolean(s.arabic) && (scriptMode === 'both' || scriptMode === 'ar')
          const showPhonetic = scriptMode === 'both' || scriptMode === 'ph' || !s.arabic

          return (
            <article
              key={s.id}
              id={`ens-surah-${s.id}`}
              className={`ens-surah-card ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                className="ens-surah-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenId((cur) => (cur === s.id ? '' : s.id))}
              >
                <span className="ens-surah-num">
                  {s.kind === 'salat' ? '✦' : String(s.number).padStart(2, '0')}
                </span>
                <span className="ens-surah-info">
                  <strong>{s.name}</strong>
                  <span>
                    {s.kind === 'salat'
                      ? ui.salatLabel
                      : `${s.verses?.length ?? 0} ${ui.versesCount}`}
                  </span>
                </span>
                <ChevronDown
                  size={17}
                  className={`ens-collapse-chevron ${isOpen ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {isOpen ? (
                <div className="ens-surah-body">
                  <div className="ens-surah-body-head">
                    {s.basmala ? <p className="ens-surah-basmala">{s.basmala}</p> : <span />}
                    <button
                      type="button"
                      className={`ens-mini-copy ${isCopied ? 'is-copied' : ''}`}
                      onClick={() => onCopy(`surah-${s.id}`, copyPayload)}
                    >
                      {isCopied ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                      <span>{isCopied ? ui.copied : ui.copy}</span>
                    </button>
                  </div>

                  {s.kind === 'salat' ? (
                    <div className="ens-salat-body">
                      {showArabic && s.arabic ? (
                        <p className="ens-arabic-text" dir="rtl" lang="ar">
                          {s.arabic}
                        </p>
                      ) : null}
                      {showArabic && showPhonetic ? (
                        <div className="ens-invoc-divider" aria-hidden="true" />
                      ) : null}
                      {showPhonetic && s.phonetic ? (
                        <p className="ens-phonetic-text" dir="ltr" lang="fr">
                          {s.phonetic}
                        </p>
                      ) : null}
                    </div>
                  ) : (
                    <ol className="ens-verses-list" dir="ltr" lang="fr">
                      {(s.verses ?? []).map((v, i) => (
                        <li key={i}>
                          <span className="ens-verse-num">{i + 1}</span>
                          <span className="ens-verse-text">{v}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              ) : null}
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function EnseignementsGuide({
  chapters,
  locale,
  categoriesLabels,
  sectionAriaLabel,
}: {
  chapters: BiblioEnseignement[]
  locale: SiteLocale
  categoriesLabels: Record<EnseignementCategory, string>
  sectionAriaLabel: string
}) {
  const ui = GUIDE_UI[locale]
  const [categoryFilter, setCategoryFilter] = useState<EnseignementCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? '')
  const [scriptMode, setScriptMode] = useState<ScriptMode>('both')
  const [fontStep, setFontStep] = useState<0 | 1 | 2>(1)
  const [tocOpen, setTocOpen] = useState(false)

  const stageRef = useRef<HTMLElement | null>(null)
  const pillsRef = useRef<HTMLDivElement | null>(null)
  const { copiedKey, copy } = useCopyState()

  useEffect(() => {
    const hashId = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : ''
    if (hashId && chapters.some((c) => c.id === hashId)) {
      const raf = window.requestAnimationFrame(() => setActiveId(hashId))
      return () => window.cancelAnimationFrame(raf)
    }
  }, [chapters])

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return chapters.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q))
      )
    })
  }, [chapters, categoryFilter, searchQuery])

  const activeChapter = useMemo(() => {
    return filteredChapters.find((c) => c.id === activeId) ?? filteredChapters[0]
  }, [filteredChapters, activeId])

  const activeIdx = activeChapter
    ? filteredChapters.findIndex((c) => c.id === activeChapter.id)
    : -1
  const prevChapter = activeIdx > 0 ? filteredChapters[activeIdx - 1] : null
  const nextChapter =
    activeIdx >= 0 && activeIdx < filteredChapters.length - 1
      ? filteredChapters[activeIdx + 1]
      : null

  const selectChapter = (id: string, scrollToStage = false) => {
    setActiveId(id)
    setTocOpen(false)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
      if (scrollToStage && stageRef.current) {
        stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const jumpToChapter = (id: string) => {
    setCategoryFilter('all')
    setSearchQuery('')
    selectChapter(id, true)
  }

  useEffect(() => {
    if (!pillsRef.current || !activeChapter) return
    const activeEl = pillsRef.current.querySelector<HTMLElement>('[aria-selected="true"]')
    activeEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [activeChapter])

  useEffect(() => {
    if (!tocOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTocOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [tocOpen])

  const scrollToAnchor = (targetId: string) => {
    const el = document.getElementById(targetId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const fontSizeClass = fontStep === 0 ? 'is-size-sm' : fontStep === 2 ? 'is-size-lg' : 'is-size-md'

  const renderBlock = (chapterId: string, block: GuideBlock, idx: number) => {
    switch (block.kind) {
      case 'heading':
        return (
          <div key={idx} id={block.id} className="ens-section-heading">
            <h4>{block.text}</h4>
            {block.subtitle ? <p>{block.subtitle}</p> : null}
          </div>
        )
      case 'steps':
        return (
          <RitualChecklist
            key={`${chapterId}-steps-${idx}`}
            storageKey={`el-ens-steps:${chapterId}:${block.id ?? idx}`}
            title={block.title}
            items={block.items}
            checklist={block.checklist}
            ui={ui}
          />
        )
      case 'invocation':
        return (
          <InvocationCard
            key={idx}
            item={block.item}
            scriptMode={scriptMode}
            ui={ui}
            copiedKey={copiedKey}
            onCopy={copy}
          />
        )
      case 'invocations':
        return (
          <div key={idx} className="ens-invoc-group">
            {block.title ? <h5 className="ens-steps-title">{block.title}</h5> : null}
            <div className="ens-invoc-stack">
              {block.items.map((item) => (
                <InvocationCard
                  key={item.id}
                  item={item}
                  scriptMode={scriptMode}
                  ui={ui}
                  copiedKey={copiedKey}
                  onCopy={copy}
                />
              ))}
            </div>
          </div>
        )
      case 'note':
        return (
          <aside
            key={idx}
            className={`ens-callout is-${block.tone}`}
            role={block.tone === 'warning' ? 'note' : undefined}
          >
            <span className="ens-callout-icon" aria-hidden="true">
              {block.tone === 'warning' ? <ShieldCheck size={18} /> : <InfoCircle size={18} />}
            </span>
            <div>
              {block.title ? <strong>{block.title}</strong> : null}
              <p>{block.text}</p>
            </div>
          </aside>
        )
      case 'quote':
        return (
          <blockquote key={idx} className="ens-quote">
            <p>{block.text}</p>
            {block.author ? <cite>{block.author}</cite> : null}
          </blockquote>
        )
      case 'list':
        return (
          <div
            key={idx}
            className={`ens-rules-card ${block.tone === 'caution' ? 'is-caution' : ''}`}
          >
            <h5>{block.title}</h5>
            <ul>
              {block.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>
        )
      case 'recitation-badges':
        return (
          <div key={idx} className="ens-badges-card">
            {block.title ? <span className="ens-selector-label">{block.title}</span> : null}
            <div className="ens-badges-row">
              {block.items.map((it, i) => (
                <div key={i} className="ens-recit-pill">
                  <strong>{it.label}</strong>
                  <span>{it.count}</span>
                </div>
              ))}
            </div>
          </div>
        )
      case 'intention-builder':
        return (
          <IntentionBuilder
            key={idx}
            hours={block.hours}
            days={block.days}
            scriptMode={scriptMode}
            ui={ui}
            copiedKey={copiedKey}
            onCopy={copy}
          />
        )
      case 'tasbih':
        return (
          <TasbihCounter
            key={block.id}
            storageKey={`el-ens-tasbih:${block.id}`}
            title={block.title}
            intro={block.intro}
            steps={block.steps}
            closing={block.closing}
            scriptMode={scriptMode}
            ui={ui}
            copiedKey={copiedKey}
            onCopy={copy}
            onJumpToChapter={jumpToChapter}
          />
        )
      case 'prayer-schedules':
        return (
          <PrayerSchedulesView
            key={idx}
            prayers={block.prayers}
            scriptMode={scriptMode}
            ui={ui}
            copiedKey={copiedKey}
            onCopy={copy}
          />
        )
      case 'surah-browser':
        return (
          <SurahBrowser
            key={idx}
            surahs={block.surahs}
            scriptMode={scriptMode}
            ui={ui}
            copiedKey={copiedKey}
            onCopy={copy}
          />
        )
    }
  }

  return (
    <div className={`ens-guide ${fontSizeClass}`}>
      {/* Category Chips */}
      <div className="biblio-filter-bar" role="tablist" aria-label={sectionAriaLabel}>
        {(['all', 'purification', 'priere', 'wird', 'sourates'] as EnseignementCategory[]).map(
          (cat) => {
            const count =
              cat === 'all'
                ? chapters.length
                : chapters.filter((e) => e.category === cat).length
            const active = categoryFilter === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`biblio-filter-chip ${active ? 'is-active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                <span>{categoriesLabels[cat]}</span>
                <span className="biblio-filter-count">{count}</span>
              </button>
            )
          },
        )}
      </div>

      {/* Mobile Search + Sommaire Trigger */}
      <div className="ens-mobile-controls">
        <div className="poesies-mobile-search ens-mobile-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            aria-label={ui.searchPlaceholder}
          />
          {searchQuery ? (
            <button
              type="button"
              className="ens-search-clear"
              onClick={() => setSearchQuery('')}
              aria-label={ui.close}
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <button
          type="button"
          className="ens-toc-trigger"
          aria-expanded={tocOpen}
          onClick={() => setTocOpen(true)}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>{ui.tocButton}</span>
        </button>
      </div>

      {/* Mobile Horizontal Chapter Picker */}
      {filteredChapters.length > 0 ? (
        <div
          ref={pillsRef}
          className="poesies-mobile-picker"
          role="tablist"
          aria-label={sectionAriaLabel}
          data-lenis-prevent
        >
          {filteredChapters.map((item) => {
            const active = activeChapter?.id === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`poesies-mobile-pill ${active ? 'is-active' : ''}`}
                onClick={() => selectChapter(item.id, false)}
              >
                <span className="poesies-mobile-pill-num">{item.number}</span>
                <span className="poesies-mobile-pill-title">{item.shortTitle}</span>
              </button>
            )
          })}
        </div>
      ) : null}

      {/* Mobile Fullscreen/Sheet Sommaire Modal */}
      {tocOpen ? (
        <div className="ens-drawer-backdrop" onClick={() => setTocOpen(false)}>
          <div
            className="ens-drawer-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={ui.tocTitle}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ens-drawer-head">
              <strong>{ui.tocTitle}</strong>
              <button
                type="button"
                className="ens-drawer-close"
                onClick={() => setTocOpen(false)}
                aria-label={ui.close}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="ens-drawer-grid" data-lenis-prevent>
              {filteredChapters.map((item) => {
                const active = activeChapter?.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ens-drawer-item ${active ? 'is-active' : ''}`}
                    onClick={() => selectChapter(item.id, true)}
                  >
                    <span className="ens-drawer-item-num">{item.number}</span>
                    <span className="ens-drawer-item-body">
                      <strong>{item.title}</strong>
                      <span>{item.badge}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* Desktop Sidebar + Active Reader Stage */}
      <div className="poesies-reader">
        <aside className="poesies-toc" aria-label={sectionAriaLabel}>
          <div className="poesies-toc-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
            />
          </div>

          <div className="poesies-toc-list" data-lenis-prevent>
            {filteredChapters.length === 0 ? (
              <p className="poesies-toc-empty">{ui.noResults}</p>
            ) : (
              filteredChapters.map((item) => {
                const active = activeChapter?.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`poesies-toc-item ${active ? 'is-active' : ''}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => selectChapter(item.id, true)}
                  >
                    <span className="poesies-toc-num">{item.number}</span>
                    <span className="biblio-toc-stack">
                      <span className="poesies-toc-title">{item.title}</span>
                      <span className="biblio-toc-meta">{item.badge}</span>
                    </span>
                  </button>
                )
              })
            )}
          </div>
        </aside>

        {activeChapter ? (
          <article ref={stageRef} className="poesies-stage ens-stage">
            <header className="poesies-stage-header ens-stage-header">
              <div className="poesies-stage-title-wrap">
                <div className="biblio-study-kicker">
                  <span className="poesies-stage-counter">
                    {activeChapter.number} · {categoriesLabels[activeChapter.category]}
                  </span>
                  <span className="ens-count-badge is-subtle">{activeChapter.badge}</span>
                </div>
                <h3>{activeChapter.title}</h3>
                <p className="biblio-stage-subtitle">{activeChapter.subtitle}</p>
              </div>

              <div className="poesies-stage-tools ens-stage-tools">
                <div
                  className="editorial-font-toggle"
                  role="group"
                  aria-label={ui.modeLabel}
                >
                  {(
                    [
                      ['both', ui.modeBoth],
                      ['ar', ui.modeAr],
                      ['ph', ui.modePh],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      className={scriptMode === mode ? 'is-active' : ''}
                      aria-pressed={scriptMode === mode}
                      onClick={() => setScriptMode(mode)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div
                  className="poesies-font-stepper"
                  role="group"
                  aria-label={ui.textSizeLabel}
                >
                  <button
                    type="button"
                    onClick={() => setFontStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))}
                    disabled={fontStep === 0}
                    aria-label={ui.decreaseText}
                  >
                    <Minus size={13} aria-hidden="true" />
                  </button>
                  <span aria-hidden="true">Aa</span>
                  <button
                    type="button"
                    onClick={() => setFontStep((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2))}
                    disabled={fontStep === 2}
                    aria-label={ui.increaseText}
                  >
                    <Plus size={13} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className={`poesies-copy-btn ${
                    copiedKey === `chapter-${activeChapter.id}` ? 'is-copied' : ''
                  }`}
                  onClick={() =>
                    copy(`chapter-${activeChapter.id}`, serializeChapterText(activeChapter))
                  }
                >
                  {copiedKey === `chapter-${activeChapter.id}` ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === `chapter-${activeChapter.id}` ? ui.copied : ui.copyChapter}
                  </span>
                </button>
              </div>
            </header>

            {activeChapter.quickLinks && activeChapter.quickLinks.length > 0 ? (
              <nav className="ens-quick-links" aria-label={ui.quickJump}>
                <span>{ui.quickJump} :</span>
                {activeChapter.quickLinks.map((lnk) => (
                  <button
                    key={lnk.id}
                    type="button"
                    className="ens-quick-link"
                    onClick={() => scrollToAnchor(lnk.id)}
                  >
                    {lnk.label}
                  </button>
                ))}
              </nav>
            ) : null}

            <div className="ens-content-flow">
              {activeChapter.blocks.map((block, idx) =>
                renderBlock(activeChapter.id, block, idx),
              )}
            </div>

            {filteredChapters.length > 1 ? (
              <div className="poesies-poem-nav">
                {prevChapter ? (
                  <button
                    type="button"
                    className="poesies-poem-nav-btn is-prev"
                    onClick={() => selectChapter(prevChapter.id, true)}
                  >
                    <span className="poesies-poem-nav-kicker">
                      <ArrowLeft size={13} aria-hidden="true" />
                      <span>{ui.prevChapter}</span>
                    </span>
                    <strong>{prevChapter.title}</strong>
                  </button>
                ) : (
                  <span />
                )}

                {nextChapter ? (
                  <button
                    type="button"
                    className="poesies-poem-nav-btn is-next"
                    onClick={() => selectChapter(nextChapter.id, true)}
                  >
                    <span className="poesies-poem-nav-kicker">
                      <span>{ui.nextChapter}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                    <strong>{nextChapter.title}</strong>
                  </button>
                ) : null}
              </div>
            ) : null}
          </article>
        ) : (
          <div className="poesies-empty-card">
            <span className="poesies-empty-icon" aria-hidden="true">
              <DocumentText size={22} />
            </span>
            <p>{ui.noResults}</p>
          </div>
        )}
      </div>
    </div>
  )
}
