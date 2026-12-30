'use client'

import { useState, type FormEvent, type KeyboardEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AlertCircle from 'reicon-react/icons/AlertCircle'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import CheckCircle2 from 'reicon-react/icons/CheckCircle'
import Eye from 'reicon-react/icons/Eye'
import EyeOff from 'reicon-react/icons/EyeOff'
import KeyRound from 'reicon-react/icons/Key'
import Loader2 from 'reicon-react/icons/Loader'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function AdminLoginScreen({ passwordConfigured }: { passwordConfigured: boolean }) {
  const router = useRouter()
  const prefersReduced = useReducedMotion()

  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [capsLockOn, setCapsLockOn] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shakeCount, setShakeCount] = useState(0)

  const handleKeyState = (e: KeyboardEvent<HTMLInputElement>) => {
    if (typeof e.getModifierState === 'function') {
      setCapsLockOn(e.getModifierState('CapsLock'))
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (loading || success) return
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const json = (await res.json()) as { authenticated?: boolean; error?: string }
      if (!res.ok || !json.authenticated) {
        setError(json.error || 'Mot de passe incorrect.')
        setShakeCount((c) => c + 1)
        return
      }
      setSuccess(true)
      setPassword('')
      window.setTimeout(() => {
        router.refresh()
      }, prefersReduced ? 80 : 380)
    } catch {
      setError('Erreur réseau lors de la connexion.')
      setShakeCount((c) => c + 1)
    } finally {
      setLoading(false)
    }
  }

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: EASE_OUT },
        }

  return (
    <div className="adm-login-page">
      <div className="adm-login-split">
        {/* Left Photographic Showcase Panel */}
        <aside className="adm-login-visual">
          <motion.div
            className="adm-login-visual-frame"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <motion.div
              className="adm-login-visual-media"
              initial={prefersReduced ? false : { scale: 1.07 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.35, ease: EASE_OUT }}
            >
              <Image
                src="/images/admin-login-bg.jpg"
                alt="Recueillement au coucher du soleil — Espace Layène"
                fill
                priority
                sizes="(max-width: 899px) 100vw, 52vw"
                className="adm-login-visual-img"
              />
            </motion.div>

            <div className="adm-login-visual-scrim" aria-hidden="true" />
            <div className="adm-login-visual-ring" aria-hidden="true" />

            <div className="adm-login-visual-inner">
              <motion.div className="adm-login-brand-top" {...fadeUp(0.08)}>
                <span className="adm-brand-mark">
                  <Image
                    src="/images/logo-espace-layene-header.png"
                    alt="Espace Layène"
                    width={34}
                    height={34}
                    unoptimized
                  />
                </span>
                <div className="adm-brand-copy">
                  <strong className="adm-brand-title">ESPACE LAYÈNE</strong>
                  <span className="adm-brand-sub">Administration</span>
                </div>
              </motion.div>

              <div className="adm-login-visual-bottom">
                <motion.span className="adm-login-pill" {...fadeUp(0.16)}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>Accès réservé aux gestionnaires</span>
                </motion.span>
                <motion.h1 {...fadeUp(0.24)}>
                  Console d’administration et de publication.
                </motion.h1>
                <motion.p {...fadeUp(0.32)}>
                  Publiez les actualités, consultez les messages reçus et administrez le patrimoine
                  éditorial d’Espace Layène en toute sérénité.
                </motion.p>
                <motion.div className="adm-login-brand-foot" {...fadeUp(0.4)}>
                  <span className="adm-login-foot-line" aria-hidden="true" />
                  <span>Une vitrine du Mahdi et du Messie (PSE)</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </aside>

        {/* Right Clean Architectural Auth Surface */}
        <main className="adm-login-main">
          <div className="adm-login-grid-bg" aria-hidden="true" />

          <motion.div className="adm-login-topbar" {...fadeUp(0.06)}>
            <Link href="/" className="adm-login-back-pill">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Retour au site public</span>
            </Link>
          </motion.div>

          <div className="adm-login-center">
            <motion.div className="adm-login-card" {...fadeUp(0.14)}>
              <div className="adm-login-head">
                <div className="adm-login-crest" aria-hidden="true">
                  <Image
                    src="/images/logo-espace-layene-header.png"
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                  />
                </div>
                <span className="adm-login-eyebrow">
                  <span aria-hidden="true" />
                  BACK-OFFICE
                </span>
                <h2>Connexion administrateur</h2>
                <p>Saisissez votre mot de passe pour accéder au tableau de bord.</p>
              </div>

              {!passwordConfigured ? (
                <div className="adm-alert adm-alert--danger" role="alert">
                  <AlertCircle size={16} aria-hidden="true" />
                  <span>
                    La variable d’environnement <code>ADMIN_PASSWORD</code> n’est pas configurée
                    sur le serveur.
                  </span>
                </div>
              ) : (
                <form className="adm-login-form" onSubmit={handleSubmit}>
                  <div className="adm-field">
                    <div className="adm-field-label-row">
                      <label htmlFor="adm-password">Mot de passe d’accès</label>
                      <span className="adm-login-enter-hint" aria-hidden="true">
                        Entrée ↵
                      </span>
                    </div>

                    <motion.div
                      key={shakeCount}
                      className={`adm-password-wrap ${error ? 'is-error' : ''} ${
                        success ? 'is-success' : ''
                      }`}
                      animate={
                        shakeCount > 0 && !prefersReduced
                          ? { x: [0, -7, 7, -5, 5, -2, 2, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.38, ease: 'easeInOut' }}
                    >
                      <KeyRound size={15} className="adm-input-leading-icon" aria-hidden="true" />
                      <input
                        id="adm-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value)
                          if (error) setError(null)
                        }}
                        onKeyUp={handleKeyState}
                        onKeyDown={handleKeyState}
                        placeholder="Entrez votre mot de passe…"
                        autoComplete="current-password"
                        autoFocus
                        disabled={loading || success}
                        required
                      />
                      <button
                        type="button"
                        className="adm-password-toggle"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={
                          showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                        }
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={showPassword ? 'hide' : 'show'}
                            className="adm-icon-swap"
                            initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.14 }}
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </motion.span>
                        </AnimatePresence>
                      </button>
                    </motion.div>

                    <AnimatePresence>
                      {capsLockOn ? (
                        <motion.p
                          className="adm-capslock-hint"
                          initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                        >
                          Verrouillage majuscules (Caps Lock) activé.
                        </motion.p>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  <AnimatePresence mode="wait">
                    {error ? (
                      <motion.div
                        key="login-error"
                        className="adm-alert adm-alert--danger"
                        role="alert"
                        initial={prefersReduced ? false : { opacity: 0, y: -6, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -4, height: 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                      >
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{error}</span>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    className={`adm-btn adm-btn--primary adm-btn--lg adm-btn--full adm-login-submit ${
                      success ? 'is-success' : ''
                    }`}
                    disabled={loading || success || password.length === 0}
                    whileHover={
                      prefersReduced || loading || success || password.length === 0
                        ? undefined
                        : { y: -1 }
                    }
                    whileTap={
                      prefersReduced || loading || success || password.length === 0
                        ? undefined
                        : { scale: 0.985 }
                    }
                    transition={{ duration: 0.16 }}
                  >
                    {success ? (
                      <>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>Connexion établie…</span>
                      </>
                    ) : loading ? (
                      <>
                        <Loader2 size={16} className="adm-spin" aria-hidden="true" />
                        <span>Vérification en cours…</span>
                      </>
                    ) : (
                      <>
                        <span>Ouvrir le back-office</span>
                        <ArrowRight size={16} className="adm-submit-arrow" aria-hidden="true" />
                      </>
                    )}
                  </motion.button>
                </form>
              )}

              <div className="adm-login-security-note">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Session chiffrée · Accès protégé</span>
              </div>
            </motion.div>
          </div>

          <footer className="adm-login-right-foot">
            <span>© {new Date().getFullYear()} Espace Layène · Administration</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
