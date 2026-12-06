import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Activity,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Loader2,
  ShieldCheck,
} from 'lucide-react'
import { WhatsAppIcon } from './WhatsAppIcon'

const FLASK_API = process.env.REACT_APP_FLASK_API || 'http://127.0.0.1:5001'
const WHATSAPP_CHANNEL_URL =
  'https://whatsapp.com/channel/0029VbCcXTL9MF9AlZa1Rf1X'
const NEWSLETTER_MESSAGE_MS = 4000

interface FooterProps {
  setActivePage: (page: string) => void
}

export function Footer({ setActivePage }: FooterProps) {
  const { t } = useTranslation()
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)
  const [subscribeMessage, setSubscribeMessage] = useState<string | null>(null)
  const [subscribeError, setSubscribeError] = useState<string | null>(null)

  useEffect(() => {
    if (!subscribeMessage) return

    const timer = window.setTimeout(() => {
      setSubscribeMessage(null)
    }, NEWSLETTER_MESSAGE_MS)

    return () => window.clearTimeout(timer)
  }, [subscribeMessage])

  const handleNewsletterSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const email = newsletterEmail.trim()

    if (!email) {
      setSubscribeError(t('footer.newsletterInvalidEmail'))
      setSubscribeMessage(null)
      return
    }

    setSubscribing(true)
    setSubscribeError(null)
    setSubscribeMessage(null)

    try {
      const response = await fetch(`${FLASK_API}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || t('footer.newsletterError'))
      }

      setSubscribeMessage(
        data.alreadySubscribed
          ? t('footer.newsletterAlreadySubscribed')
          : t('footer.newsletterSuccess')
      )
      setNewsletterEmail('')
    } catch (error) {
      setSubscribeError(
        error instanceof Error ? error.message : t('footer.newsletterError')
      )
    } finally {
      setSubscribing(false)
    }
  }

  const socialLinks = [
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Facebook, href: '#', label: 'Facebook' },
    { Icon: Instagram, href: '#', label: 'Instagram' },
    { Icon: Linkedin, href: '#', label: 'LinkedIn' },
    {
      Icon: WhatsAppIcon,
      href: WHATSAPP_CHANNEL_URL,
      label: t('footer.whatsappChannel'),
      external: true,
    },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-[#302B43] bg-[#171524] pb-10 pt-16">
      <div className="ovacare-gradient-bg absolute left-0 right-0 top-0 h-[2px] opacity-80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <button
              type="button"
              onClick={() => setActivePage('home')}
              className="mb-4 flex items-center gap-2.5 focus:outline-none"
            >
              <div className="ovacare-gradient-bg flex h-9 w-9 items-center justify-center rounded-xl">
                <Activity className="h-5 w-5 text-[#12111E]" strokeWidth={2.5} />
              </div>
              <span className="font-heading text-xl font-extrabold text-[#F4F0FA]">
                Ova<span className="ovacare-gradient-text">Care</span>
              </span>
            </button>
            <p className="mb-6 text-sm leading-relaxed text-[#B8B1CC]">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#302B43] bg-[#1C192B] text-[#888197] transition hover:border-[#908BFA]/50 hover:text-[#908BFA]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-heading text-xs font-bold uppercase tracking-wider text-[#F4F0FA]">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {[
                { name: t('navbar.home'), id: 'home' },
                { name: t('navbar.aiScan'), id: 'scan' },
                { name: t('navbar.education'), id: 'education' },
                { name: t('navbar.doctors'), id: 'doctors' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActivePage(item.id)}
                    className="text-sm text-[#B8B1CC] transition-colors hover:text-[#908BFA]"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources / Legal */}
          <div>
            <h3 className="mb-4 font-heading text-xs font-bold uppercase tracking-wider text-[#F4F0FA]">
              {t('footer.contact')}
            </h3>
            <ul className="space-y-3">
              {[
                { name: t('footer.aboutUs'), href: '#trust-privacy' },
                { name: t('footer.privacyPolicy'), href: '#trust-privacy' },
                { name: t('footer.termsOfService'), href: '#trust-privacy' },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-[#B8B1CC] transition-colors hover:text-[#908BFA]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 font-heading text-xs font-bold uppercase tracking-wider text-[#F4F0FA]">
              {t('footer.followUs')}
            </h3>
            <p className="mb-4 text-sm text-[#B8B1CC]">
              {t('footer.newsletterDescription')}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
              <div className="flex overflow-hidden rounded-xl border border-[#302B43] bg-[#1C192B] focus-within:border-[#908BFA]">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t('footer.newsletterPlaceholder')}
                  disabled={subscribing}
                  className="w-full flex-1 bg-transparent px-3.5 py-2.5 text-sm text-[#F4F0FA] placeholder-[#888197] focus:outline-none disabled:opacity-60"
                  aria-label={t('footer.newsletterPlaceholder')}
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="ovacare-gradient-bg flex items-center justify-center px-4 text-[#12111E] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  aria-label={t('footer.newsletterSubscribe')}
                >
                  {subscribing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </button>
              </div>
              {subscribeMessage && (
                <p className="text-xs font-medium text-[#58C995]">{subscribeMessage}</p>
              )}
              {subscribeError && (
                <p className="text-xs font-medium text-[#F17F91]">{subscribeError}</p>
              )}
            </form>
          </div>
        </div>

        {/* Clinical Disclaimer & Copyright */}
        <div className="border-t border-[#302B43] pt-8">
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#302B43] bg-[#1C192B]/70 p-4 text-xs leading-relaxed text-[#888197]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#908BFA]" />
            <p>{t('footer.clinicalDisclaimer')}</p>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-[#888197]">
              © {new Date().getFullYear()} OvaCare. {t('footer.allRightsReserved')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#888197]">
              <span>{t('footer.encryptedUploads')}</span>
              <span>{t('footer.userControlledDeletion')}</span>
              <span>{t('footer.decisionSupportOnly')}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
