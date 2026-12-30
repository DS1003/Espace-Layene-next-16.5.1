'use client'

import '@/app/styles/subpages.css'
import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Call from 'reicon-react/icons/Call'
import CheckCircle from 'reicon-react/icons/CheckCircle'
import Clock from 'reicon-react/icons/Clock'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import Location from 'reicon-react/icons/Location'
import MessageText from 'reicon-react/icons/MessageText'
import Send from 'reicon-react/icons/Send'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal } from '@/components/motion-reveal'
import type { SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import { SocialLinksBar } from '@/components/social-links-bar'
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  CONTACT_TOPIC_LABELS,
  CONTACT_TOPICS,
  CONTACT_WHATSAPP_URL,
  type ContactTopic,
} from '@/lib/contact-types'

type ContactUiCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  title: string
  lead: string
  metricPhoneLabel: string
  metricPlaceLabel: string
  metricLangsLabel: string
  formKicker: string
  formTitle: string
  formSubtitle: string
  nameLabel: string
  namePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  phoneLabel: string
  phonePlaceholder: string
  contactRequirementHint: string
  topicLabel: string
  subjectLabel: string
  subjectPlaceholder: string
  messageLabel: string
  messagePlaceholder: string
  submitLabel: string
  submittingLabel: string
  successTitle: string
  successBody: string
  sendAnother: string
  directKicker: string
  directTitle: string
  directBody: string
  callAction: string
  whatsappAction: string
  availabilityLabel: string
  availabilityValue: string
  locationKicker: string
  locationTitle: string
  locationBody: string
  quickLinksTitle: string
  quickLinks: { label: string; href: string }[]
  privacyTitle: string
  privacyBody: string
  networkError: string
}

const CONTACT_COPY: Record<SiteLocale, ContactUiCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Contact',
    eyebrow: 'ESPACE LAYÈNE · ÉCOUTE & PROXIMITÉ',
    title: 'Contactez-nous',
    lead: 'Une question, une contribution documentaire, un partenariat ou une demande liée à l’Appel 2027 ? Écrivez directement à l’équipe d’Espace Layène.',
    metricPhoneLabel: 'Ligne directe & WhatsApp',
    metricPlaceLabel: 'Yoff · Cambérène · Ngor',
    metricLangsLabel: 'Écoute en FR · AR · WO',
    formKicker: 'FORMULAIRE DE CONTACT',
    formTitle: 'Envoyer un message',
    formSubtitle:
      'Votre message est transmis directement à l’équipe éditoriale d’Espace Layène qui vous répondra dans les meilleurs délais.',
    nameLabel: 'Nom complet *',
    namePlaceholder: 'Ex. : Seydina Diop',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.com',
    phoneLabel: 'Téléphone / WhatsApp',
    phonePlaceholder: '+221 77 000 00 00',
    contactRequirementHint:
      'Renseignez au moins votre adresse e-mail ou votre numéro de téléphone afin que nous puissions vous répondre.',
    topicLabel: 'Sujet de votre message',
    subjectLabel: 'Objet *',
    subjectPlaceholder: 'Ex. : Proposition d’archive, question sur l’Appel 2027…',
    messageLabel: 'Message *',
    messagePlaceholder: 'Décrivez votre demande ou votre message avec précision…',
    submitLabel: 'Envoyer le message',
    submittingLabel: 'Envoi en cours…',
    successTitle: 'Message bien reçu',
    successBody:
      'Merci pour votre prise de contact. Votre message a bien été transmis à l’équipe d’Espace Layène, qui vous répondra très prochainement.',
    sendAnother: 'Envoyer un autre message',
    directKicker: 'CONTACT DIRECT',
    directTitle: 'Téléphone & WhatsApp',
    directBody:
      'Pour une demande urgente, un échange direct ou un partage d’information communautaire, vous pouvez nous joindre par téléphone ou sur WhatsApp.',
    callAction: 'Appeler',
    whatsappAction: 'Écrire sur WhatsApp',
    availabilityLabel: 'Disponibilité',
    availabilityValue: 'Lundi – Dimanche · 09h00 – 20h00 (GMT)',
    locationKicker: 'ANCRAGE',
    locationTitle: 'Yoff · Dakar, Sénégal',
    locationBody:
      'Au cœur de la presqu’île du Cap-Vert, au service de la mémoire de l’Appel et de la communauté layène au Sénégal et dans la diaspora.',
    quickLinksTitle: 'Accès rapides',
    quickLinks: [
      { label: 'Lieux saints', href: '/lieux-personnages/lieux-saints' },
      { label: 'Horaires de prière', href: '/horaires-priere' },
      { label: 'Actualités', href: '/actualite' },
    ],
    privacyTitle: 'Confidentialité respectée',
    privacyBody:
      'Vos coordonnées servent uniquement à répondre à votre demande et ne sont jamais partagées avec des tiers.',
    networkError: 'Impossible d’envoyer le message pour le moment. Vérifiez votre connexion.',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'اتصل بنا',
    eyebrow: 'فضاء لايين · تواصل وقرب',
    title: 'تواصل معنا',
    lead: 'هل لديكم سؤال أو مساهمة توثيقية أو شراكة أو استفسار حول نداء 2027؟ راسلوا فريق فضاء لايين مباشرة.',
    metricPhoneLabel: 'هاتف مباشر وواتساب',
    metricPlaceLabel: 'يوف · كامبيرين · نغور',
    metricLangsLabel: 'نتواصل بالعربية والفرنسية والولوفية',
    formKicker: 'نموذج التواصل',
    formTitle: 'أرسل رسالة',
    formSubtitle: 'تصل رسالتكم مباشرة إلى فريق تحرير فضاء لايين للرد عليكم في أقرب وقت ممكن.',
    nameLabel: 'الاسم الكامل *',
    namePlaceholder: 'الاسم واللقب',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'الهاتف / واتساب',
    phonePlaceholder: '+221 77 000 00 00',
    contactRequirementHint: 'يُرجى إدخال البريد الإلكتروني أو رقم الهاتف على الأقل لنتمكن من الرد عليكم.',
    topicLabel: 'موضوع الرسالة',
    subjectLabel: 'العنوان *',
    subjectPlaceholder: 'مثال: استفسار حول نداء 2027 أو مساهمة أرشيفية…',
    messageLabel: 'الرسالة *',
    messagePlaceholder: 'اكتبوا رسالتكم هنا بكل وضوح…',
    submitLabel: 'إرسال الرسالة',
    submittingLabel: 'جارٍ الإرسال…',
    successTitle: 'تم استلام رسالتكم بنجاح',
    successBody:
      'شكراً لتواصلكم معنا. وصلت رسالتكم إلى فريق فضاء لايين وسيتواصل معكم في أقرب الآجال.',
    sendAnother: 'إرسال رسالة أخرى',
    directKicker: 'تواصل مباشر',
    directTitle: 'الهاتف والواتساب',
    directBody:
      'للاستفسارات العاجلة أو التواصل المباشر أو مشاركة الأخبار المجتمعية، يمكنكم الاتصال أو المراسلة عبر واتساب.',
    callAction: 'اتصال هاتفي',
    whatsappAction: 'مراسلة عبر واتساب',
    availabilityLabel: 'أوقات التواصل',
    availabilityValue: 'يومياً · 09:00 – 20:00 (توقيت غرينتش)',
    locationKicker: 'الموقع',
    locationTitle: 'يوف · داكار، السنغال',
    locationBody:
      'في قلب شبه جزيرة الرأس الأخضر، في خدمة ذاكرة النداء والجماعة اللايينية في السنغال والمهجر.',
    quickLinksTitle: 'روابط سريعة',
    quickLinks: [
      { label: 'الأماكن المقدسة', href: '/lieux-personnages/lieux-saints' },
      { label: 'مواقيت الصلاة', href: '/horaires-priere' },
      { label: 'الأخبار', href: '/actualite' },
    ],
    privacyTitle: 'احترام الخصوصية',
    privacyBody: 'تُستخدم بياناتكم فقط للرد على رسالتكم ولا تُشارك أبداً مع أي طرف ثالث.',
    networkError: 'تعذّر إرسال الرسالة حالياً. يُرجى التحقق من الاتصال بالإنترنت.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Jokkondoo',
    eyebrow: 'ESPACE LAYÈNE · JOKKONDOO',
    title: 'Jokkondool ak nun',
    lead: 'Am nga laaj, walla xibaar, walla jàppale ci Woote 2027 ? Bindal équipe bu Espace Layène ci sa bopp.',
    metricPhoneLabel: 'Telefon ak WhatsApp',
    metricPlaceLabel: 'Yoff · Cambérène · Ngor',
    metricLangsLabel: 'FR · AR · WO',
    formKicker: 'BATAXAL',
    formTitle: 'Yónnee ab bataaxal',
    formSubtitle: 'Sa bataaxal dafay jëm ci équipe bu Espace Layène ngir ñu tontu la ci gaaw.',
    nameLabel: 'Sa tur bu mat *',
    namePlaceholder: 'Misaal : Seydina Diop',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'yaw@misaal.com',
    phoneLabel: 'Telefon / WhatsApp',
    phonePlaceholder: '+221 77 000 00 00',
    contactRequirementHint: 'Dugalal sa e-mail walla sa nimero telefon ngir ñu mëna la tontu.',
    topicLabel: 'Mbirum bataaxal bi',
    subjectLabel: 'Boppu bataaxal bi *',
    subjectPlaceholder: 'Misaal : Laaj ci Woote 2027…',
    messageLabel: 'Sa bataaxal *',
    messagePlaceholder: 'Bindal sa laaj walla sa kàddu fii…',
    submitLabel: 'Yónnee bataaxal bi',
    submittingLabel: 'Mi ngi yónnee…',
    successTitle: 'Jot nañu sa bataaxal',
    successBody:
      'Jërëjëf ci sa jokkondoo. Équipe bu Espace Layène jot na sa bataaxal te dina la tontu ci gaaw.',
    sendAnother: 'Yónnee beneen bataaxal',
    directKicker: 'JOKKONDOO BU GAAW',
    directTitle: 'Telefon ak WhatsApp',
    directBody: 'Ngir waxtaan bu gaaw walla joxe xibaar, mën nga nu woo walla bind nu ci WhatsApp.',
    callAction: 'Woo',
    whatsappAction: 'Bind ci WhatsApp',
    availabilityLabel: 'Waxtuy jokkondoo',
    availabilityValue: 'Altine – Dimaas · 09h00 – 20h00 (GMT)',
    locationKicker: 'BARAB BI',
    locationTitle: 'Yoff · Dakar, Senegaal',
    locationBody: 'Ci Yoff, Cambérène ak Ngor, ngir taxawu taariixu Woote bi ak mbooloo Layène bi.',
    quickLinksTitle: 'Yoon yu gaaw',
    quickLinks: [
      { label: 'Barab yu sell yi', href: '/lieux-personnages/lieux-saints' },
      { label: 'Waxtuy julli', href: '/horaires-priere' },
      { label: 'Xibaar yi', href: '/actualite' },
    ],
    privacyTitle: 'Sutura',
    privacyBody: 'Say xibaar dañuy jëfandikoo ngir tontu la rekk, duñu leen jox kenn.',
    networkError: 'Mëneesul yónnee bataaxal bi léegi. Seetal sa connexion.',
  },
}

export function ContactPage() {
  const { locale } = useLocale()
  const t = CONTACT_COPY[locale]
  const isArabic = locale === 'AR'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState<ContactTopic>('general')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // Anti-spam honeypot

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMsg(null)
    setSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          topic,
          subject,
          message,
          locale,
          website,
        }),
      })

      const json = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || t.networkError)
        return
      }

      setSent(true)
      setFullName('')
      setEmail('')
      setPhone('')
      setTopic('general')
      setSubject('')
      setMessage('')
      setWebsite('')
    } catch {
      setErrorMsg(t.networkError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero mahdi-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <Image
              src="/images/bg-horaires-mosquee.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: 'center 38%' }}
            />
          </div>

          <div className="mahdi-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{t.breadcrumbHome}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{t.breadcrumbCurrent}</span>
            </nav>

            <div className="mahdi-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.eyebrow}
                </p>
                <h1>{t.title}</h1>
                <p className="structured-intro">{t.lead}</p>
              </div>

              <div className="mahdi-hero-metrics">
                <div className="mahdi-hero-metric">
                  <strong dir="ltr">{CONTACT_PHONE_DISPLAY}</strong>
                  <span>{t.metricPhoneLabel}</span>
                </div>
                <div className="mahdi-hero-metric">
                  <strong>Yoff · Dakar</strong>
                  <span>{t.metricPlaceLabel}</span>
                </div>
                <div className="mahdi-hero-metric">
                  <strong>FR · AR · WO</strong>
                  <span>{t.metricLangsLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            <div className="contact-layout">
              {/* MAIN COLUMN: CONTACT FORM */}
              <MotionReveal className="contact-form-card" y={14}>
                <div className="contact-card-head">
                  <span className="contact-kicker">
                    <MessageText size={14} aria-hidden="true" />
                    <span>{t.formKicker}</span>
                  </span>
                  <h2>{t.formTitle}</h2>
                  <p>{t.formSubtitle}</p>
                </div>

                {sent ? (
                  <div className="contact-success-box" role="status" aria-live="polite">
                    <span className="contact-success-icon" aria-hidden="true">
                      <CheckCircle size={28} weight="Filled" />
                    </span>
                    <h3>{t.successTitle}</h3>
                    <p>{t.successBody}</p>
                    <button
                      type="button"
                      className="button-outline"
                      onClick={() => setSent(false)}
                    >
                      <span>{t.sendAnother}</span>
                    </button>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    {/* Anti-spam honeypot field */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="contact-website">Site web</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-name">{t.nameLabel}</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.namePlaceholder}
                      />
                    </div>

                    <div className="contact-field-row">
                      <div className="contact-field">
                        <label htmlFor="contact-email">{t.emailLabel}</label>
                        <input
                          id="contact-email"
                          type="email"
                          maxLength={180}
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t.emailPlaceholder}
                        />
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-phone">{t.phoneLabel}</label>
                        <input
                          id="contact-phone"
                          type="tel"
                          maxLength={36}
                          autoComplete="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.phonePlaceholder}
                        />
                      </div>
                    </div>

                    <p className="contact-field-hint">{t.contactRequirementHint}</p>

                    <div className="contact-field">
                      <span className="contact-label">{t.topicLabel}</span>
                      <div className="contact-topic-pills" role="radiogroup" aria-label={t.topicLabel}>
                        {CONTACT_TOPICS.map((item) => {
                          const active = topic === item
                          return (
                            <button
                              key={item}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              className={`contact-topic-pill ${active ? 'is-active' : ''}`}
                              onClick={() => setTopic(item)}
                            >
                              {CONTACT_TOPIC_LABELS[item][locale]}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-subject">{t.subjectLabel}</label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        minLength={3}
                        maxLength={180}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder={t.subjectPlaceholder}
                      />
                    </div>

                    <div className="contact-field">
                      <div className="contact-field-head">
                        <label htmlFor="contact-message">{t.messageLabel}</label>
                        <span className="contact-char-count">{message.length} / 4000</span>
                      </div>
                      <textarea
                        id="contact-message"
                        rows={6}
                        required
                        minLength={10}
                        maxLength={4000}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.messagePlaceholder}
                      />
                    </div>

                    {errorMsg ? (
                      <div className="contact-error-alert" role="alert">
                        <InfoCircle size={16} aria-hidden="true" />
                        <span>{errorMsg}</span>
                      </div>
                    ) : null}

                    <button
                      type="submit"
                      className="button-primary contact-submit-btn"
                      disabled={submitting}
                    >
                      <Send size={16} aria-hidden="true" />
                      <span>{submitting ? t.submittingLabel : t.submitLabel}</span>
                    </button>
                  </form>
                )}
              </MotionReveal>

              {/* SIDE COLUMN: DIRECT CHANNELS & INFO */}
              <aside className="contact-aside">
                {/* Phone & WhatsApp Highlight Card */}
                <div className="contact-direct-card">
                  <span className="contact-direct-kicker">
                    <Call size={14} aria-hidden="true" />
                    <span>{t.directKicker}</span>
                  </span>
                  <h3>{t.directTitle}</h3>
                  <p>{t.directBody}</p>

                  <a href={CONTACT_PHONE_TEL} className="contact-phone-display" dir="ltr">
                    {CONTACT_PHONE_DISPLAY}
                  </a>

                  <div className="contact-direct-actions">
                    <a href={CONTACT_PHONE_TEL} className="contact-action-btn is-gold">
                      <Call size={16} aria-hidden="true" />
                      <span>{t.callAction}</span>
                    </a>
                    <a
                      href={CONTACT_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-action-btn is-ghost"
                    >
                      <MessageText size={16} aria-hidden="true" />
                      <span>{t.whatsappAction}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>

                  <div className="contact-availability">
                    <Clock size={14} aria-hidden="true" />
                    <div>
                      <span>{t.availabilityLabel}</span>
                      <strong>{t.availabilityValue}</strong>
                    </div>
                  </div>
                </div>

                {/* Location & Quick Links */}
                <div className="contact-info-card">
                  <span className="contact-info-kicker">
                    <Location size={14} aria-hidden="true" />
                    <span>{t.locationKicker}</span>
                  </span>
                  <h3>{t.locationTitle}</h3>
                  <p>{t.locationBody}</p>

                  <div className="contact-quick-links">
                    <span className="contact-quick-title">{t.quickLinksTitle}</span>
                    <div className="contact-quick-grid">
                      {t.quickLinks.map((item) => (
                        <Link key={item.href} href={item.href} className="contact-quick-link">
                          <span>{item.label}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <SocialLinksBar locale={locale} variant="contact" />
                </div>

                {/* Privacy card */}
                <div className="contact-privacy-card">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <div>
                    <strong>{t.privacyTitle}</strong>
                    <p>{t.privacyBody}</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
