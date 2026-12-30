'use client'

import '@/app/styles/subpages.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import CloseCircle from 'reicon-react/icons/CloseCircle'
import Download from 'reicon-react/icons/Download'
import ExitFullscreen from 'reicon-react/icons/ExitFullscreen'
import FilePdf from 'reicon-react/icons/FilePdf'
import Fullscreen from 'reicon-react/icons/Fullscreen'
import Page from 'reicon-react/icons/Page'
import RotateRight from 'reicon-react/icons/RotateRight'
import SearchZoomIn from 'reicon-react/icons/SearchZoomIn'
import SearchZoomOut from 'reicon-react/icons/SearchZoomOut'
import type { SiteLocale } from '@/components/site-architecture'

export type PdfReaderDocument = {
  src: string
  title: string
  subtitle?: string
  fileSize?: string
}

const PDF_UI_LABELS: Record<
  SiteLocale,
  {
    loading: string
    errorTitle: string
    errorBody: string
    openNative: string
    download: string
    close: string
    prevPage: string
    nextPage: string
    zoomOut: string
    zoomIn: string
    resetZoom: string
    rotate: string
    fullscreen: string
    exitFullscreen: string
    thumbnails: string
    pageOf: string
    pageLabel: string
  }
> = {
  FR: {
    loading: 'Chargement du document PDF…',
    errorTitle: 'Impossible d’afficher le PDF dans le lecteur',
    errorBody: 'Vous pouvez toutefois ouvrir ou télécharger le fichier PDF directement.',
    openNative: 'Ouvrir dans un onglet',
    download: 'Télécharger',
    close: 'Fermer',
    prevPage: 'Page précédente',
    nextPage: 'Page suivante',
    zoomOut: 'Zoom arrière',
    zoomIn: 'Zoom avant',
    resetZoom: 'Ajuster à la largeur',
    rotate: 'Pivoter de 90°',
    fullscreen: 'Plein écran',
    exitFullscreen: 'Quitter le plein écran',
    thumbnails: 'Vignettes des pages',
    pageOf: 'sur',
    pageLabel: 'Page',
  },
  AR: {
    loading: 'جاري تحميل ملف PDF…',
    errorTitle: 'تعذّر عرض الملف داخل القارئ',
    errorBody: 'يمكنك فتح ملف PDF أو تحميله مباشرة.',
    openNative: 'فتح في نافذة جديدة',
    download: 'تحميل',
    close: 'إغلاق',
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    zoomOut: 'تصغير',
    zoomIn: 'تكبير',
    resetZoom: 'ملاءمة العرض',
    rotate: 'تدوير 90°',
    fullscreen: 'ملء الشاشة',
    exitFullscreen: 'إنهاء ملء الشاشة',
    thumbnails: 'مصغرات الصفحات',
    pageOf: 'من',
    pageLabel: 'صفحة',
  },
  WO: {
    loading: 'PDF bi ngi ubbiku…',
    errorTitle: 'Mëneesul wone PDF bi fii',
    errorBody: 'Man nga ubbi walla téléchargé PDF bi léegi.',
    openNative: 'Ubbi ci beneen xët',
    download: 'Téléchargé',
    close: 'Tëj',
    prevPage: 'Xët wi jiitu',
    nextPage: 'Xët wi ci topp',
    zoomOut: 'Wàññi',
    zoomIn: 'Yokku',
    resetZoom: 'Méngale yaatu gi',
    rotate: 'Wëlbati 90°',
    fullscreen: 'Wone ci lépp',
    exitFullscreen: 'Génn wone ci lépp',
    thumbnails: 'Nataali xët yi',
    pageOf: 'ci',
    pageLabel: 'Xët',
  },
}

function PdfPageCanvas({
  doc,
  pageNumber,
  scale,
  rotation,
  fallbackAspect,
  scrollRoot,
  onRegisterNode,
}: {
  doc: PDFDocumentProxy
  pageNumber: number
  scale: number
  rotation: number
  fallbackAspect: number
  scrollRoot: HTMLDivElement | null
  onRegisterNode: (pageNumber: number, el: HTMLDivElement | null) => void
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const renderTaskRef = useRef<RenderTask | null>(null)
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2)
  const [renderedSize, setRenderedSize] = useState<{ width: number; height: number } | null>(null)

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      wrapRef.current = node
      onRegisterNode(pageNumber, node)
    },
    [onRegisterNode, pageNumber],
  )

  useEffect(() => {
    const node = wrapRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true)
        }
      },
      {
        root: scrollRoot,
        rootMargin: '750px 0px',
      },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [scrollRoot])

  useEffect(() => {
    if (!shouldRender || scale <= 0) return
    let cancelled = false

    async function paint() {
      const canvas = canvasRef.current
      if (!canvas) return
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel()
          renderTaskRef.current = null
        }
        const page = await doc.getPage(pageNumber)
        if (cancelled) return

        const viewport = page.getViewport({ scale, rotation })
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const cssWidth = Math.max(1, Math.floor(viewport.width))
        const cssHeight = Math.max(1, Math.floor(viewport.height))

        canvas.width = Math.floor(cssWidth * dpr)
        canvas.height = Math.floor(cssHeight * dpr)
        canvas.style.width = `${cssWidth}px`
        canvas.style.height = `${cssHeight}px`
        setRenderedSize({ width: cssWidth, height: cssHeight })

        const task = page.render({
          canvas,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        })
        renderTaskRef.current = task
        await task.promise
        if (!cancelled) {
          renderTaskRef.current = null
        }
      } catch (err) {
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          err.name === 'RenderingCancelledException'
        ) {
          return
        }
      }
    }

    paint()
    return () => {
      cancelled = true
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel()
        renderTaskRef.current = null
      }
    }
  }, [doc, pageNumber, scale, rotation, shouldRender])

  const placeholderWidth = renderedSize ? renderedSize.width : Math.round(595 * scale)
  const placeholderHeight = renderedSize
    ? renderedSize.height
    : Math.round(placeholderWidth * fallbackAspect)

  return (
    <div
      ref={setRef}
      className="pdf-page-sheet"
      data-page={pageNumber}
      style={{
        width: `${placeholderWidth}px`,
        minHeight: `${placeholderHeight}px`,
      }}
    >
      <canvas ref={canvasRef} className="pdf-page-canvas" />
      <span className="pdf-page-badge" aria-hidden="true">
        {pageNumber}
      </span>
    </div>
  )
}

function PdfThumbnailItem({
  doc,
  pageNumber,
  isActive,
  railRoot,
  onSelect,
}: {
  doc: PDFDocumentProxy
  pageNumber: number
  isActive: boolean
  railRoot: HTMLElement | null
  onSelect: (pageNumber: number) => void
}) {
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [visible, setVisible] = useState(pageNumber <= 6)

  useEffect(() => {
    const node = btnRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setVisible(true)
      },
      { root: railRoot, rootMargin: '300px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [railRoot])

  useEffect(() => {
    if (!visible) return
    let cancelled = false
    let task: RenderTask | null = null

    async function renderThumb() {
      const canvas = canvasRef.current
      if (!canvas) return
      try {
        const page = await doc.getPage(pageNumber)
        if (cancelled) return
        const base = page.getViewport({ scale: 1 })
        const thumbScale = 128 / base.width
        const viewport = page.getViewport({ scale: thumbScale })
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
        canvas.width = Math.floor(viewport.width * dpr)
        canvas.height = Math.floor(viewport.height * dpr)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`
        task = page.render({
          canvas,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        })
        await task.promise
      } catch {
        // Ignore cancellation errors on unmount
      }
    }

    renderThumb()
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [doc, pageNumber, visible])

  return (
    <button
      ref={btnRef}
      type="button"
      className={`pdf-thumb-btn ${isActive ? 'is-active' : ''}`}
      onClick={() => onSelect(pageNumber)}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className="pdf-thumb-frame">
        <canvas ref={canvasRef} />
      </span>
      <span className="pdf-thumb-num">{pageNumber}</span>
    </button>
  )
}

export function PdfReaderModal({
  document: docMeta,
  locale,
  onClose,
}: {
  document: PdfReaderDocument
  locale: SiteLocale
  onClose: () => void
}) {
  const labels = PDF_UI_LABELS[locale]
  const isArabic = locale === 'AR'

  const overlayRef = useRef<HTMLDivElement | null>(null)
  const [viewportEl, setViewportEl] = useState<HTMLDivElement | null>(null)
  const [railEl, setRailEl] = useState<HTMLElement | null>(null)
  const pageNodesRef = useRef<Record<number, HTMLDivElement | null>>({})

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null)
  const [numPages, setNumPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageInput, setPageInput] = useState('1')
  const [zoomFactor, setZoomFactor] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [basePageSize, setBasePageSize] = useState({ width: 595, height: 842 })
  const [stageWidth, setStageWidth] = useState(860)
  const [progress, setProgress] = useState(0)
  const [loadError, setLoadError] = useState(false)
  const [showRail, setShowRail] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Open thumbnail rail by default on wide desktop screens
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1120) return
    const raf = window.requestAnimationFrame(() => setShowRail(true))
    return () => window.cancelAnimationFrame(raf)
  }, [])

  // Lock background page scroll cleanly
  useEffect(() => {
    const prevOverflow = window.document.body.style.overflow
    window.document.body.style.overflow = 'hidden'
    return () => {
      window.document.body.style.overflow = prevOverflow
    }
  }, [])

  // Observe viewport width for crisp responsive Fit-Width calculation
  useEffect(() => {
    const el = viewportEl
    if (!el) return
    const updateWidth = () => setStageWidth(el.clientWidth || 860)
    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [viewportEl, showRail])

  // Track Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(window.document.fullscreenElement))
    }
    window.document.addEventListener('fullscreenchange', onFsChange)
    return () => window.document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  // Load real PDF binary via pdfjs-dist worker
  useEffect(() => {
    let active = true
    let destroyTask: (() => Promise<void>) | null = null

    async function loadPdf() {
      setPdfDoc(null)
      setNumPages(0)
      setCurrentPage(1)
      setPageInput('1')
      setZoomFactor(1)
      setRotation(0)
      setProgress(8)
      setLoadError(false)

      try {
        // Restrict PDF viewer strictly to safe internal /docs/*.pdf paths (prevent path traversal / arbitrary URLs)
        const src = docMeta.src.trim()
        if (
          !src.startsWith('/docs/') ||
          src.includes('..') ||
          src.includes('\\') ||
          !/\.pdf$/i.test(src)
        ) {
          if (active) setLoadError(true)
          return
        }

        const pdfjs = await import('pdfjs-dist')
        if (!active) return
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

        const loadingTask = pdfjs.getDocument({
          url: src,
          standardFontDataUrl: '/pdfjs/standard_fonts/',
          useWasm: false,
          verbosity: 0,
        })
        destroyTask = () => loadingTask.destroy()

        loadingTask.onProgress = (evt: { loaded: number; total?: number }) => {
          if (!active) return
          if (evt.total && evt.total > 0) {
            setProgress(Math.min(96, Math.round((evt.loaded / evt.total) * 100)))
          }
        }

        const loadedDoc = await loadingTask.promise
        if (!active) {
          await loadingTask.destroy().catch(() => {})
          return
        }

        const firstPage = await loadedDoc.getPage(1)
        const vp = firstPage.getViewport({ scale: 1 })
        if (!active) return

        setBasePageSize({ width: vp.width || 595, height: vp.height || 842 })
        setNumPages(loadedDoc.numPages)
        setPdfDoc(loadedDoc)
        setProgress(100)
      } catch (err) {
        console.error('[PdfReader] Failed to load PDF:', err)
        if (active) setLoadError(true)
      }
    }

    loadPdf()
    return () => {
      active = false
      if (destroyTask) {
        destroyTask().catch(() => {})
      }
    }
  }, [docMeta.src])

  const registerPageNode = useCallback((pageNumber: number, el: HTMLDivElement | null) => {
    pageNodesRef.current[pageNumber] = el
  }, [])

  const scrollToPage = useCallback(
    (target: number) => {
      const clamped = Math.max(1, Math.min(numPages || 1, target))
      setCurrentPage(clamped)
      setPageInput(String(clamped))
      const node = pageNodesRef.current[clamped]
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [numPages],
  )

  // Keep page counter synced with scroll position
  const handleViewportScroll = useCallback(() => {
    const scroller = viewportEl
    if (!scroller || numPages <= 1) return
    const threshold = scroller.scrollTop + scroller.clientHeight * 0.34
    let bestPage = 1
    for (let i = 1; i <= numPages; i++) {
      const node = pageNodesRef.current[i]
      if (node && node.offsetTop <= threshold) {
        bestPage = i
      } else if (node && node.offsetTop > threshold) {
        break
      }
    }
    setCurrentPage((prev) => {
      if (prev !== bestPage) setPageInput(String(bestPage))
      return bestPage
    })
  }, [viewportEl, numPages])

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (window.document.fullscreenElement) {
          window.document.exitFullscreen().catch(() => {})
        } else {
          onClose()
        }
        return
      }
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        scrollToPage(currentPage + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        scrollToPage(currentPage - 1)
      } else if (e.key === '+' || e.key === '=') {
        setZoomFactor((z) => Math.min(2, Number((z + 0.15).toFixed(2))))
      } else if (e.key === '-') {
        setZoomFactor((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentPage, onClose, scrollToPage])

  const handleToggleFullscreen = async () => {
    try {
      if (!window.document.fullscreenElement) {
        await overlayRef.current?.requestFullscreen()
      } else {
        await window.document.exitFullscreen()
      }
    } catch {
      // Fullscreen API unavailable
    }
  }

  const isRotatedSideways = rotation % 180 !== 0
  const naturalWidth = isRotatedSideways ? basePageSize.height : basePageSize.width
  const naturalHeight = isRotatedSideways ? basePageSize.width : basePageSize.height
  const fallbackAspect = naturalHeight / naturalWidth
  const horizontalPad = stageWidth < 640 ? 20 : 48
  const fitWidth = Math.max(260, Math.min(stageWidth - horizontalPad, 900))
  const effectiveScale = (fitWidth / naturalWidth) * zoomFactor

  const pageNumbers = Array.from({ length: numPages }, (_, i) => i + 1)

  const modalUi = (
    <div
      ref={overlayRef}
      className="pdf-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={docMeta.title}
      dir={isArabic ? 'rtl' : 'ltr'}
      data-lenis-prevent
    >
      {/* Top Studio Toolbar */}
      <header className="pdf-toolbar">
        <div className="pdf-toolbar-left">
          <button
            type="button"
            className={`pdf-tool-btn pdf-rail-toggle ${showRail ? 'is-active' : ''}`}
            onClick={() => setShowRail((v) => !v)}
            aria-label={labels.thumbnails}
            aria-pressed={showRail}
            title={labels.thumbnails}
          >
            <Page size={17} aria-hidden="true" />
          </button>

          <span className="pdf-doc-icon" aria-hidden="true">
            <FilePdf size={18} />
          </span>

          <div className="pdf-doc-title-wrap">
            <h2>{docMeta.title}</h2>
            {docMeta.subtitle ? <span>{docMeta.subtitle}</span> : null}
          </div>
        </div>

        {/* Center Page & Zoom Controls */}
        <div className="pdf-toolbar-center">
          <div className="pdf-control-group" aria-label={labels.pageLabel}>
            <button
              type="button"
              className="pdf-tool-btn"
              onClick={() => scrollToPage(currentPage - 1)}
              disabled={currentPage <= 1 || numPages === 0}
              aria-label={labels.prevPage}
              title={labels.prevPage}
            >
              <ArrowLeft size={15} aria-hidden="true" />
            </button>

            <form
              className="pdf-page-jump"
              onSubmit={(e) => {
                e.preventDefault()
                const parsed = Number.parseInt(pageInput, 10)
                if (Number.isFinite(parsed)) scrollToPage(parsed)
                else setPageInput(String(currentPage))
              }}
            >
              <input
                type="text"
                inputMode="numeric"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value.replace(/[^0-9]/g, ''))}
                onBlur={() => {
                  const parsed = Number.parseInt(pageInput, 10)
                  if (Number.isFinite(parsed) && parsed !== currentPage) scrollToPage(parsed)
                  else setPageInput(String(currentPage))
                }}
                aria-label={labels.pageLabel}
              />
              <span>
                / {numPages || '–'}
              </span>
            </form>

            <button
              type="button"
              className="pdf-tool-btn"
              onClick={() => scrollToPage(currentPage + 1)}
              disabled={numPages === 0 || currentPage >= numPages}
              aria-label={labels.nextPage}
              title={labels.nextPage}
            >
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="pdf-control-group">
            <button
              type="button"
              className="pdf-tool-btn"
              onClick={() => setZoomFactor((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
              disabled={zoomFactor <= 0.6}
              aria-label={labels.zoomOut}
              title={labels.zoomOut}
            >
              <SearchZoomOut size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="pdf-zoom-readout"
              onClick={() => setZoomFactor(1)}
              title={labels.resetZoom}
            >
              {Math.round(zoomFactor * 100)}%
            </button>

            <button
              type="button"
              className="pdf-tool-btn"
              onClick={() => setZoomFactor((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
              disabled={zoomFactor >= 2}
              aria-label={labels.zoomIn}
              title={labels.zoomIn}
            >
              <SearchZoomIn size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="pdf-tool-btn pdf-hide-sm"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              aria-label={labels.rotate}
              title={labels.rotate}
            >
              <RotateRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="pdf-toolbar-right">
          <button
            type="button"
            className="pdf-tool-btn pdf-hide-sm"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
            title={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
          >
            {isFullscreen ? (
              <ExitFullscreen size={16} aria-hidden="true" />
            ) : (
              <Fullscreen size={16} aria-hidden="true" />
            )}
          </button>

          <a
            href={docMeta.src}
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-tool-btn pdf-hide-sm"
            aria-label={labels.openNative}
            title={labels.openNative}
          >
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <a href={docMeta.src} download className="pdf-download-btn">
            <Download size={14} aria-hidden="true" />
            <span>{labels.download}</span>
          </a>

          <button
            type="button"
            className="pdf-close-btn"
            onClick={onClose}
            aria-label={labels.close}
            title={labels.close}
          >
            <CloseCircle size={18} aria-hidden="true" />
            <span className="pdf-hide-sm">{labels.close}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace: Thumbnails Rail + Canvas Pages Stage */}
      <div className="pdf-workspace">
        {showRail && pdfDoc ? (
          <aside ref={setRailEl} className="pdf-thumb-rail" data-lenis-prevent>
            {pageNumbers.map((pageNum) => (
              <PdfThumbnailItem
                key={pageNum}
                doc={pdfDoc}
                pageNumber={pageNum}
                isActive={currentPage === pageNum}
                railRoot={railEl}
                onSelect={scrollToPage}
              />
            ))}
          </aside>
        ) : null}

        <div
          ref={setViewportEl}
          className="pdf-stage-scroll"
          onScroll={handleViewportScroll}
          data-lenis-prevent
        >
          {loadError ? (
            <div className="pdf-state-card">
              <FilePdf size={28} aria-hidden="true" />
              <h3>{labels.errorTitle}</h3>
              <p>{labels.errorBody}</p>
              <div className="pdf-state-actions">
                <a
                  href={docMeta.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdf-download-btn"
                >
                  <span>{labels.openNative}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={docMeta.src} download className="pdf-close-btn">
                  <Download size={14} aria-hidden="true" />
                  <span>{labels.download}</span>
                </a>
              </div>
            </div>
          ) : !pdfDoc ? (
            <div className="pdf-state-card">
              <FilePdf size={28} aria-hidden="true" />
              <h3>{labels.loading}</h3>
              <div className="pdf-progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          ) : (
            <div className="pdf-pages-column">
              {pageNumbers.map((pageNum) => (
                <PdfPageCanvas
                  key={pageNum}
                  doc={pdfDoc}
                  pageNumber={pageNum}
                  scale={effectiveScale}
                  rotation={rotation}
                  fallbackAspect={fallbackAspect}
                  scrollRoot={viewportEl}
                  onRegisterNode={registerPageNode}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )

  if (typeof window === 'undefined') return null
  return createPortal(modalUi, window.document.body)
}
