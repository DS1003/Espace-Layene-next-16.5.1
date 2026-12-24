'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowSwapHorizontal from 'reicon-react/icons/ArrowSwapHorizontal'
import TransferV from 'reicon-react/icons/TransferV'
import Check from 'reicon-react/icons/Check'
import Download from 'reicon-react/icons/Download'
import ImagePlus from 'reicon-react/icons/ImagePlus'
import Lock from 'reicon-react/icons/Lock'
import Crosshairs from 'reicon-react/icons/Crosshairs'
import RotateLeft from 'reicon-react/icons/RotateLeft'
import RotateRight from 'reicon-react/icons/RotateRight'
import Upload from 'reicon-react/icons/Upload'
import SearchZoomIn from 'reicon-react/icons/SearchZoomIn'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { useLocale } from '@/components/locale-provider'
import type { SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'

const FRAME_SRC = '/images/affiche-jy-serai-2027-frame.png'
const CANVAS_W = 1080
const CANVAS_H = 1205

// Normalized cutout coordinates measured from affiche-jy-serai-2027-frame.png
const WIN_LEFT = 0.2567 * CANVAS_W
const WIN_RIGHT = 0.7349 * CANVAS_W
const WIN_TOP = 0.2925 * CANVAS_H
const WIN_BOTTOM = 0.7455 * CANVAS_H
const WIN_W = WIN_RIGHT - WIN_LEFT
const WIN_H = WIN_BOTTOM - WIN_TOP
const WIN_CX = (WIN_LEFT + WIN_RIGHT) / 2
const WIN_CY = (WIN_TOP + WIN_BOTTOM) / 2

type PosterCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  dateDays: string
  dateMonth: string
  datePlaces: string
  title: string
  intro: string
  uploadCta: string
  uploadShort: string
  changePhoto: string
  uploadHint: string
  dragHint: string
  posXLabel: string
  posYLabel: string
  placeholderLine1: string
  placeholderLine2: string
  badgeToggleLabel: string
  badgeText: string
  zoomLabel: string
  rotateLabel: string
  resetLabel: string
  downloadLabel: string
  downloadShort: string
  downloadedLabel: string
  privacyNote: string
  stepUpload: string
  stepAdjust: string
  stepSignature: string
  stepShare: string
  errorFormat: string
}

const posterCopy: Record<SiteLocale, PosterCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Affiche «\u00A0J’y\u00A0serai\u00A0»',
    eyebrow: 'APPEL 2027 · #FARLOOTI CI APPEL BI',
    dateDays: '09–10',
    dateMonth: 'Janvier 2027',
    datePlaces: 'Cambérène · Ngor · Yoff',
    title: 'Affiche «\u00A0J’y\u00A0serai\u00A0!\u00A0»',
    intro:
      'Placez votre photo dans le blason officiel du 148ᵉ anniversaire de l’Appel et partagez-la en un clic.',
    uploadCta: 'Choisir ma photo',
    uploadShort: 'Ma photo',
    changePhoto: 'Changer',
    uploadHint: 'JPG, PNG ou WebP · Portrait conseillé',
    dragHint: 'Glissez la photo · Molette ou pincement',
    posXLabel: 'Gauche / Droite',
    posYLabel: 'Haut / Bas',
    placeholderLine1: 'Votre photo ici',
    placeholderLine2: 'Touchez pour ajouter',
    badgeToggleLabel: 'Mention «\u00A0J’y\u00A0serai\u00A0!\u00A0»',
    badgeText: 'J’Y SERAI !',
    zoomLabel: 'Zoom',
    rotateLabel: 'Pivoter',
    resetLabel: 'Recadrer',
    downloadLabel: 'Télécharger PNG',
    downloadShort: 'Télécharger',
    downloadedLabel: 'Téléchargée',
    privacyNote: 'Votre photo reste uniquement sur votre appareil : rien n’est envoyé vers un serveur.',
    stepUpload: '01 · Photo',
    stepAdjust: '02 · Cadrage',
    stepSignature: '03 · Mention',
    stepShare: '04 · Export',
    errorFormat: 'Format non pris en charge. Veuillez choisir une image JPG, PNG ou WebP.',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'ملصق «سأكون حاضراً»',
    eyebrow: 'النداء 2027 · #FARLOOTI CI APPEL BI',
    dateDays: '09–10',
    dateMonth: 'يناير 2027',
    datePlaces: 'كامبيرين · نغور · يوف',
    title: 'ملصق «\u00A0سأكون\u00A0حاضراً!\u00A0»',
    intro:
      'أضف صورتك داخل الشعار الرسمي للذكرى 148 للنداء وشاركها مباشرة على الشبكات الاجتماعية.',
    uploadCta: 'اختر صورتي',
    uploadShort: 'صورتي',
    changePhoto: 'تغيير',
    uploadHint: 'JPG أو PNG أو WebP · صورة شخصية واضحة',
    dragHint: 'اسحب الصورة · إصبعان للتكبير',
    posXLabel: 'يمين / يسار',
    posYLabel: 'أعلى / أسفل',
    placeholderLine1: 'صورتك هنا',
    placeholderLine2: 'انقر للإضافة',
    badgeToggleLabel: 'عبارة «سأكون حاضراً!»',
    badgeText: 'سأكون حاضراً!',
    zoomLabel: 'تكبير',
    rotateLabel: 'تدوير',
    resetLabel: 'إعادة ضبط',
    downloadLabel: 'تحميل PNG',
    downloadShort: 'تحميل',
    downloadedLabel: 'تم التحميل',
    privacyNote: 'تبقى صورتك على جهازك فقط ولا يتم رفعها إلى أي خادم.',
    stepUpload: '01 · الصورة',
    stepAdjust: '02 · الإطار',
    stepSignature: '03 · العبارة',
    stepShare: '04 · التحميل',
    errorFormat: 'صيغة غير مدعومة. يُرجى اختيار صورة JPG أو PNG أو WebP.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Affiche «\u00A0Maa\u00A0ngi\u00A0fa\u00A0»',
    eyebrow: 'APPEL 2027 · #FARLOOTI CI APPEL BI',
    dateDays: '09–10',
    dateMonth: 'Sanwiye 2027',
    datePlaces: 'Cambérène · Ngor · Yoff',
    title: 'Affiche «\u00A0Maa\u00A0ngi\u00A0fa\u00A0!\u00A0»',
    intro:
      'Dugalal sa nataal ci màndargay 148ᵉ atum Woote bi te séddoo ko ci WhatsApp ak Instagram.',
    uploadCta: 'Tànn sama nataal',
    uploadShort: 'Nataal',
    changePhoto: 'Soppi',
    uploadHint: 'JPG, PNG walla WebP · Nataal bu leer',
    dragHint: 'Diri nataal bi · Ñaari baaraam ngir yaatal',
    posXLabel: 'Càmmoñ / Ndeyjoor',
    posYLabel: 'Kaw / Suuf',
    placeholderLine1: 'Sa nataal fii',
    placeholderLine2: 'Bësal ngir yokk',
    badgeToggleLabel: 'Wone «\u00A0Maa\u00A0ngi\u00A0fa\u00A0!\u00A0»',
    badgeText: 'MAA NGI FA !',
    zoomLabel: 'Yaatal',
    rotateLabel: 'Wëlbati',
    resetLabel: 'Jubalaat',
    downloadLabel: 'Yebbi PNG',
    downloadShort: 'Yebbi',
    downloadedLabel: 'Yebbi na',
    privacyNote: 'Sa nataal dafay des ci sa telefon rekk : dara du dem ci serveur.',
    stepUpload: '01 · Nataal',
    stepAdjust: '02 · Jubal bi',
    stepSignature: '03 · Kàddu bi',
    stepShare: '04 · Yebbi',
    errorFormat: 'Nataal bi jaarul. Tànnal JPG, PNG walla WebP.',
  },
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

/**
 * Client-side "J'y serai !" poster studio injecting a visitor's photo inside the Appel 2027 shield frame.
 */
export function PosterGenerator() {
  const { locale } = useLocale()
  const t = posterCopy[locale]
  const isArabic = locale === 'AR'

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const frameRef = useRef<HTMLImageElement | null>(null)
  const photoRef = useRef<HTMLImageElement | null>(null)
  const photoUrlRef = useRef<string | null>(null)
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map())
  const pinchRef = useRef<{ startDist: number; startZoom: number } | null>(null)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
  } | null>(null)

  const [frameReady, setFrameReady] = useState(false)
  const [hasPhoto, setHasPhoto] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [zoom, setZoom] = useState(1.15)
  const [rotation, setRotation] = useState(0)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [showBadge, setShowBadge] = useState(true)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [downloaded, setDownloaded] = useState(false)

  const getPanLimits = useCallback((nextZoom: number, nextRotation: number) => {
    const img = photoRef.current
    if (!img) {
      return { maxX: Math.round(WIN_W * 0.45), maxY: Math.round(WIN_H * 0.45) }
    }
    const rotated = nextRotation % 180 !== 0
    const effW = rotated ? img.naturalHeight : img.naturalWidth
    const effH = rotated ? img.naturalWidth : img.naturalHeight
    const baseScale = Math.max((WIN_W + 18) / effW, (WIN_H + 18) / effH)
    const drawW = effW * baseScale * nextZoom
    const drawH = effH * baseScale * nextZoom
    return {
      maxX: Math.round(Math.max(WIN_W * 0.42, (drawW - WIN_W) / 2 + 64)),
      maxY: Math.round(Math.max(WIN_H * 0.42, (drawH - WIN_H) / 2 + 64)),
    }
  }, [])

  const clampOffset = useCallback(
    (nextX: number, nextY: number, nextZoom: number, nextRotation: number) => {
      const { maxX, maxY } = getPanLimits(nextZoom, nextRotation)
      return {
        x: Math.round(Math.max(-maxX, Math.min(maxX, nextX))),
        y: Math.round(Math.max(-maxY, Math.min(maxY, nextY))),
      }
    },
    [getPanLimits],
  )

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const frame = frameRef.current
    if (!canvas || !frame || !frameReady) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)

    // Shield interior backdrop
    ctx.fillStyle = '#eef4f8'
    ctx.fillRect(WIN_LEFT - 12, WIN_TOP - 12, WIN_W + 24, WIN_H + 24)

    const img = photoRef.current
    if (img && hasPhoto) {
      const rotated = rotation % 180 !== 0
      const effW = rotated ? img.naturalHeight : img.naturalWidth
      const effH = rotated ? img.naturalWidth : img.naturalHeight
      const baseScale = Math.max((WIN_W + 18) / effW, (WIN_H + 18) / effH)
      const scale = baseScale * zoom

      ctx.save()
      ctx.beginPath()
      ctx.rect(WIN_LEFT - 12, WIN_TOP - 12, WIN_W + 24, WIN_H + 24)
      ctx.clip()
      ctx.translate(WIN_CX + offset.x, WIN_CY + offset.y)
      ctx.rotate((rotation * Math.PI) / 180)
      ctx.scale(scale, scale)
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2)
      ctx.restore()

      // Subtle alignment crosshair only while actively repositioning
      if (isDragging) {
        ctx.save()
        ctx.strokeStyle = 'rgba(242, 214, 125, 0.6)'
        ctx.lineWidth = 1.5
        ctx.setLineDash([8, 8])
        ctx.beginPath()
        ctx.moveTo(WIN_CX, WIN_TOP)
        ctx.lineTo(WIN_CX, WIN_BOTTOM)
        ctx.moveTo(WIN_LEFT, WIN_CY)
        ctx.lineTo(WIN_RIGHT, WIN_CY)
        ctx.stroke()
        ctx.restore()
      }

      // Soft bottom vignette for optional badge legibility
      if (showBadge) {
        const vig = ctx.createLinearGradient(0, WIN_BOTTOM - 165, 0, WIN_BOTTOM)
        vig.addColorStop(0, 'rgba(5, 29, 46, 0)')
        vig.addColorStop(1, 'rgba(5, 29, 46, 0.36)')
        ctx.fillStyle = vig
        ctx.fillRect(WIN_LEFT - 12, WIN_BOTTOM - 165, WIN_W + 24, 175)
      }
    } else {
      // Minimalist empty placeholder silhouette inside the shield
      const bg = ctx.createLinearGradient(0, WIN_TOP, 0, WIN_BOTTOM)
      bg.addColorStop(0, '#f4f8fb')
      bg.addColorStop(1, '#e1edf5')
      ctx.fillStyle = bg
      ctx.fillRect(WIN_LEFT - 12, WIN_TOP - 12, WIN_W + 24, WIN_H + 24)

      ctx.save()
      ctx.fillStyle = 'rgba(14, 85, 133, 0.16)'
      ctx.beginPath()
      ctx.arc(WIN_CX, WIN_CY - 68, 56, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(WIN_CX, WIN_CY + 94, 108, Math.PI, 0, false)
      ctx.closePath()
      ctx.fill()

      ctx.textAlign = 'center'
      ctx.fillStyle = '#072E49'
      ctx.font = isArabic
        ? '700 32px "Amiri", "Noto Sans Arabic", sans-serif'
        : '700 28px "Montserrat", "Poppins", sans-serif'
      ctx.fillText(t.placeholderLine1, WIN_CX, WIN_CY + 148)

      ctx.fillStyle = '#4B5B66'
      ctx.font = isArabic
        ? '500 22px "Noto Sans Arabic", sans-serif'
        : '500 20px "Poppins", sans-serif'
      ctx.fillText(t.placeholderLine2, WIN_CX, WIN_CY + 184)
      ctx.restore()
    }

    // Draw official transparent Appel 2027 shield frame on top
    ctx.drawImage(frame, 0, 0, CANVAS_W, CANVAS_H)

    // Optional "J'y serai !" badge matched to the Appel 2027 poster palette
    // (#0B5C91 / #053069 blues, #FFFFFF frame/text, #DEB476 medallion gold)
    if (hasPhoto && showBadge) {
      ctx.save()
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const badgeLabel = t.badgeText
      ctx.font = isArabic
        ? '700 22px "Amiri", "Noto Sans Arabic", sans-serif'
        : '800 18px "Montserrat", "Poppins", sans-serif'
      const badgeWidth = ctx.measureText(badgeLabel).width

      const pillW = Math.min(340, badgeWidth + 76)
      const pillH = 46
      const pillX = WIN_CX - pillW / 2
      const pillY = WIN_BOTTOM - 108

      // Soft lift shadow separating the badge cleanly over white or dark outfits
      ctx.save()
      ctx.shadowColor = 'rgba(5, 48, 105, 0.34)'
      ctx.shadowBlur = 18
      ctx.shadowOffsetY = 6
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 10)
      const fillGrad = ctx.createLinearGradient(0, pillY, 0, pillY + pillH)
      fillGrad.addColorStop(0, '#0B5C91')
      fillGrad.addColorStop(1, '#053069')
      ctx.fillStyle = fillGrad
      ctx.fill()
      ctx.restore()

      // Crisp white outer border echoing the shield & footer bar
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 10)
      ctx.lineWidth = 3
      ctx.strokeStyle = '#FFFFFF'
      ctx.stroke()

      // Tiny medallion-gold diamonds flanking the text
      const drawDiamond = (cx: number, cy: number, r: number) => {
        ctx.beginPath()
        ctx.moveTo(cx, cy - r)
        ctx.lineTo(cx + r, cy)
        ctx.lineTo(cx, cy + r)
        ctx.lineTo(cx - r, cy)
        ctx.closePath()
        ctx.fillStyle = '#DEB476'
        ctx.fill()
      }
      const diamondOffset = badgeWidth / 2 + 17
      const cy = pillY + pillH / 2
      drawDiamond(WIN_CX - diamondOffset, cy, 4)
      drawDiamond(WIN_CX + diamondOffset, cy, 4)

      ctx.fillStyle = '#FFFFFF'
      ctx.fillText(badgeLabel, WIN_CX, cy + (isArabic ? 0 : 1), pillW - 56)
      ctx.restore()
    }
  }, [frameReady, hasPhoto, isArabic, isDragging, offset, rotation, showBadge, t, zoom])

  useEffect(() => {
    const img = new window.Image()
    img.onload = () => {
      frameRef.current = img
      setFrameReady(true)
    }
    img.src = FRAME_SRC

    return () => {
      if (photoUrlRef.current) {
        URL.revokeObjectURL(photoUrlRef.current)
      }
    }
  }, [])

  useEffect(() => {
    renderCanvas()
  }, [renderCanvas])

  useEffect(() => {
    let active = true
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) renderCanvas()
      })
    }
    return () => {
      active = false
    }
  }, [renderCanvas])

  useEffect(() => {
    if (!downloaded) return
    const timer = window.setTimeout(() => setDownloaded(false), 3000)
    return () => window.clearTimeout(timer)
  }, [downloaded])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !hasPhoto) return

    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const delta = event.deltaY < 0 ? 0.08 : -0.08
      setZoom((prev) => {
        const next = Math.max(0.8, Math.min(3, Number((prev + delta).toFixed(2))))
        setOffset((o) => clampOffset(o.x, o.y, next, rotation))
        return next
      })
    }

    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [clampOffset, hasPhoto, rotation])

  function loadFile(file: File | null) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrorMsg(t.errorFormat)
      return
    }
    setErrorMsg(null)

    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      if (photoUrlRef.current) {
        URL.revokeObjectURL(photoUrlRef.current)
      }
      photoUrlRef.current = url
      photoRef.current = img
      setZoom(1.15)
      setRotation(0)
      setOffset({ x: 0, y: 0 })
      setHasPhoto(true)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      setErrorMsg(t.errorFormat)
    }
    img.src = url
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    loadFile(file)
    event.target.value = ''
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (!hasPhoto) {
      fileInputRef.current?.click()
      return
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointersRef.current.size === 2) {
      const [a, b] = Array.from(pointersRef.current.values())
      pinchRef.current = {
        startDist: Math.hypot(b.x - a.x, b.y - a.y) || 1,
        startZoom: zoom,
      }
      dragRef.current = null
      return
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    }
    setIsDragging(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (pointersRef.current.has(event.pointerId)) {
      pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }

    if (pointersRef.current.size === 2 && pinchRef.current) {
      const [a, b] = Array.from(pointersRef.current.values())
      const dist = Math.hypot(b.x - a.x, b.y - a.y)
      const nextZoom = Math.max(
        0.8,
        Math.min(3, Number(((pinchRef.current.startZoom * dist) / pinchRef.current.startDist).toFixed(2))),
      )
      setZoom(nextZoom)
      setOffset((prev) => clampOffset(prev.x, prev.y, nextZoom, rotation))
      return
    }

    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const rect = event.currentTarget.getBoundingClientRect()
    const scaleX = CANVAS_W / rect.width
    const scaleY = CANVAS_H / rect.height
    const rawX = drag.originX + (event.clientX - drag.startX) * scaleX
    const rawY = drag.originY + (event.clientY - drag.startY) * scaleY
    setOffset(clampOffset(rawX, rawY, zoom, rotation))
  }

  function handlePointerUp(event: PointerEvent<HTMLCanvasElement>) {
    pointersRef.current.delete(event.pointerId)
    if (pointersRef.current.size < 2) {
      pinchRef.current = null
    }
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null
      if (pointersRef.current.size === 0) {
        setIsDragging(false)
      }
    }
  }

  function handleCanvasKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    if (!hasPhoto) return
    const step = event.shiftKey ? 24 : 8
    let dx = 0
    let dy = 0
    if (event.key === 'ArrowLeft') dx = -step
    else if (event.key === 'ArrowRight') dx = step
    else if (event.key === 'ArrowUp') dy = -step
    else if (event.key === 'ArrowDown') dy = step
    else return

    event.preventDefault()
    setOffset((prev) => clampOffset(prev.x + dx, prev.y + dy, zoom, rotation))
  }

  function handleZoomChange(nextZoom: number) {
    setZoom(nextZoom)
    setOffset((prev) => clampOffset(prev.x, prev.y, nextZoom, rotation))
  }

  function handleRotate() {
    const nextRot = (rotation + 90) % 360
    setRotation(nextRot)
    setOffset((prev) => clampOffset(prev.x, prev.y, zoom, nextRot))
  }

  function handleReset() {
    setZoom(1.15)
    setRotation(0)
    setOffset({ x: 0, y: 0 })
  }

  function getCanvasBlob(): Promise<Blob | null> {
    return new Promise((resolve) => {
      canvasRef.current?.toBlob((blob) => resolve(blob), 'image/png', 1)
    })
  }

  async function triggerDownload(blob: Blob) {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'appel-2027-jy-serai-espace-layene.png'
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function handleDownload() {
    const blob = await getCanvasBlob()
    if (!blob) return
    await triggerDownload(blob)
    setDownloaded(true)
  }

  const { maxX, maxY } = getPanLimits(zoom, rotation)
  const zoomPercent = Math.round(((zoom - 0.8) / 2.2) * 100)
  const posXPct = maxX > 0 ? Math.round(((offset.x + maxX) / (maxX * 2)) * 100) : 50
  const posYPct = maxY > 0 ? Math.round(((offset.y + maxY) / (maxY * 2)) * 100) : 50

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero poster-hero">
          <div className="poster-hero-bg" aria-hidden="true">
            <Image
              src="/images/bg-event-appel.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="poster-hero-bg-img"
            />
          </div>
          <div className="poster-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{t.breadcrumbHome}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{t.breadcrumbCurrent}</span>
            </nav>

            <div className="poster-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.eyebrow}
                </p>
                <h1>{t.title}</h1>
                <p className="structured-intro">{t.intro}</p>
              </div>
              <div className="poster-hero-date" aria-hidden="true">
                <span className="poster-hero-days" dir="ltr">{t.dateDays}</span>
                <span className="poster-hero-month">{t.dateMonth}</span>
                <span className="poster-hero-places">{t.datePlaces}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="poster-studio-section" aria-label={t.title}>
          <div className="poster-studio-grid">
            <div
              className={`poster-stage ${isDragOver ? 'is-drag-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragOver(true)
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragOver(false)
                loadFile(e.dataTransfer.files?.[0] ?? null)
              }}
            >
              <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className={`poster-canvas ${hasPhoto ? 'has-photo' : ''} ${isDragging ? 'is-dragging' : ''}`}
                tabIndex={hasPhoto ? 0 : -1}
                onKeyDown={handleCanvasKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label={t.title}
              />
              {hasPhoto ? (
                <p className="poster-drag-hint">
                  <Crosshairs size={13} aria-hidden="true" />
                  <span>{t.dragHint}</span>
                </p>
              ) : null}
            </div>

            <div className="poster-controls-panel">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleFileChange}
              />

              <div className="poster-step poster-step--inline">
                <div>
                  <span className="poster-step-label">{t.stepUpload}</span>
                  <p className="poster-hint">{t.uploadHint}</p>
                </div>
                <button
                  type="button"
                  className={hasPhoto ? 'poster-tool-btn poster-change-btn' : 'button-primary poster-upload-btn'}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {hasPhoto ? (
                    <ImagePlus size={15} aria-hidden="true" />
                  ) : (
                    <Upload size={16} aria-hidden="true" />
                  )}
                  <span>{hasPhoto ? t.changePhoto : t.uploadCta}</span>
                </button>
              </div>
              {errorMsg ? (
                <p className="poster-error" role="alert">
                  {errorMsg}
                </p>
              ) : null}

              <div className="poster-step">
                <span className="poster-step-label">{t.stepAdjust}</span>

                <div className="poster-zoom-row">
                  <div className="poster-field poster-zoom-field">
                    <div className="poster-slider-head">
                      <label htmlFor="poster-zoom">
                        <SearchZoomIn size={14} aria-hidden="true" />
                        <span>{t.zoomLabel}</span>
                      </label>
                      <span className="poster-slider-val">{Math.round(zoom * 100)}%</span>
                    </div>
                    <input
                      id="poster-zoom"
                      type="range"
                      min="0.8"
                      max="3"
                      step="0.02"
                      value={zoom}
                      disabled={!hasPhoto}
                      onChange={(e) => handleZoomChange(Number(e.target.value))}
                      className="poster-range"
                      style={{ '--zoom-pct': `${zoomPercent}%` } as CSSProperties}
                    />
                  </div>
                  <div className="poster-quick-actions">
                    <button
                      type="button"
                      className="poster-tool-btn"
                      disabled={!hasPhoto}
                      onClick={handleRotate}
                      title={t.rotateLabel}
                    >
                      <RotateRight size={15} aria-hidden="true" />
                      <span>{t.rotateLabel}</span>
                    </button>
                    <button
                      type="button"
                      className="poster-tool-btn"
                      disabled={!hasPhoto}
                      onClick={handleReset}
                      title={t.resetLabel}
                    >
                      <RotateLeft size={15} aria-hidden="true" />
                      <span>{t.resetLabel}</span>
                    </button>
                  </div>
                </div>

                <div className="poster-pan-grid">
                  <div className="poster-field">
                    <div className="poster-slider-head">
                      <label htmlFor="poster-pos-x">
                        <ArrowSwapHorizontal size={13} aria-hidden="true" />
                        <span>{t.posXLabel}</span>
                      </label>
                    </div>
                    <input
                      id="poster-pos-x"
                      type="range"
                      min={-maxX}
                      max={maxX}
                      step={2}
                      value={offset.x}
                      disabled={!hasPhoto}
                      onChange={(e) =>
                        setOffset((prev) => clampOffset(Number(e.target.value), prev.y, zoom, rotation))
                      }
                      className="poster-range"
                      style={{ '--zoom-pct': `${posXPct}%` } as CSSProperties}
                    />
                  </div>

                  <div className="poster-field">
                    <div className="poster-slider-head">
                      <label htmlFor="poster-pos-y">
                        <TransferV size={13} aria-hidden="true" />
                        <span>{t.posYLabel}</span>
                      </label>
                    </div>
                    <input
                      id="poster-pos-y"
                      type="range"
                      min={-maxY}
                      max={maxY}
                      step={2}
                      value={offset.y}
                      disabled={!hasPhoto}
                      onChange={(e) =>
                        setOffset((prev) => clampOffset(prev.x, Number(e.target.value), zoom, rotation))
                      }
                      className="poster-range"
                      style={{ '--zoom-pct': `${posYPct}%` } as CSSProperties}
                    />
                  </div>
                </div>
              </div>

              <div className="poster-step">
                <span className="poster-step-label">{t.stepSignature}</span>
                <div className="poster-switch-row">
                  <span className="poster-switch-label">{t.badgeToggleLabel}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showBadge}
                    aria-label={t.badgeToggleLabel}
                    className={`poster-switch ${showBadge ? 'is-on' : ''}`}
                    onClick={() => setShowBadge((prev) => !prev)}
                  >
                    <span className="poster-switch-thumb" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="poster-step poster-step--last">
                <span className="poster-step-label">{t.stepShare}</span>
                <div className="poster-export-actions">
                  <button
                    type="button"
                    className="button-primary poster-download-btn"
                    disabled={!hasPhoto || !frameReady}
                    onClick={handleDownload}
                  >
                    {downloaded ? (
                      <Check size={17} aria-hidden="true" />
                    ) : (
                      <Download size={17} aria-hidden="true" />
                    )}
                    <span>{downloaded ? t.downloadedLabel : t.downloadLabel}</span>
                  </button>
                </div>

                <p className="poster-privacy">
                  <Lock size={13} aria-hidden="true" />
                  <span>{t.privacyNote}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <div className="poster-mobile-bar" role="region" aria-label={t.stepShare}>
        <button
          type="button"
          className="poster-mobile-bar-photo"
          onClick={() => fileInputRef.current?.click()}
        >
          {hasPhoto ? (
            <ImagePlus size={16} aria-hidden="true" />
          ) : (
            <Upload size={16} aria-hidden="true" />
          )}
          <span>{hasPhoto ? t.changePhoto : t.uploadShort}</span>
        </button>

        <button
          type="button"
          className="button-primary poster-mobile-bar-download"
          disabled={!hasPhoto || !frameReady}
          onClick={handleDownload}
        >
          {downloaded ? (
            <Check size={17} aria-hidden="true" />
          ) : (
            <Download size={17} aria-hidden="true" />
          )}
          <span>{downloaded ? t.downloadedLabel : t.downloadShort}</span>
        </button>
      </div>
    </div>
  )
}
