import {
  ArrowRightIcon,
  EnvelopeSimpleIcon,
  InstagramLogoIcon,
  WhatsappLogoIcon,
} from '@phosphor-icons/react/ssr'
import { Cookies } from 'react-cookie-consent'
import { useTranslations } from 'use-intl'
import Button from '../../components/Button'
import Label from '../../components/Label'
import PageHeading from '../../components/PageHeading'
import { COOKIE_NAME, useCookieConsent } from '../../contexts/CookieConsent'
import {
  CITY,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE,
  POSTAL_CODE,
  STREET,
  WHATSAPP_HREF,
} from '../../data/contact'

const MAPS_URL = 'https://maps.app.goo.gl/YzGZmehdjhm61MWg7'
const MAPS_EMBED_SRC =
  'https://maps-api-ssl.google.com/maps?hl=pt-PT&ll=38.736264,-9.267537&output=embed&q=38.736266,-9.267587&z=15'

export default function Contacts() {
  const t = useTranslations()
  const { consent, setConsent } = useCookieConsent()

  function acceptCookies() {
    Cookies.set(COOKIE_NAME, 'true', { expires: 365 })
    setConsent('true')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
      <PageHeading className="mb-12">{t('contact.heading')}</PageHeading>

      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <Button
          to={WHATSAPP_HREF}
          variant="bare"
          className="contact-card relative overflow-hidden rounded-3xl bg-navy text-cream"
        >
          <span className="pointer-events-none absolute -top-11 -right-11 size-36 rounded-full border border-gold-ring" />
          <span className="icon-circle relative bg-gold-strong">
            <WhatsappLogoIcon
              size={22}
              weight="light"
              color="var(--color-gold)"
            />
          </span>
          <span>
            <Label className="mb-2 block text-gold">
              {t('contact.whatsappLabel')}
            </Label>
            <span className="block font-heading text-2xl font-semibold sm:text-3xl">
              {PHONE}
            </span>
          </span>
        </Button>

        <Button
          to={`mailto:${EMAIL}`}
          variant="bare"
          className="card contact-card text-ink"
        >
          <span className="icon-circle bg-panel">
            <EnvelopeSimpleIcon
              size={22}
              weight="light"
              color="var(--color-indigo)"
            />
          </span>
          <span>
            <Label className="mb-2 block text-ink-muted">
              {t('contact.emailLabel')}
            </Label>
            <span className="block font-heading text-xl font-medium wrap-break-word sm:text-2xl">
              {EMAIL}
            </span>
          </span>
        </Button>

        <Button
          to={INSTAGRAM_URL}
          variant="bare"
          className="card contact-card text-ink"
        >
          <span className="icon-circle bg-panel">
            <InstagramLogoIcon
              size={22}
              weight="light"
              color="var(--color-indigo)"
            />
          </span>
          <span>
            <Label className="mb-2 block text-ink-muted">
              {t('contact.instagramLabel')}
            </Label>
            <span className="block font-heading text-xl font-medium sm:text-2xl">
              {`@${INSTAGRAM_HANDLE}`}
            </span>
          </span>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card flex flex-col gap-4 p-8">
          <Label className="text-ink-muted">{t('contact.whereLabel')}</Label>
          <span className="font-heading text-2xl leading-snug font-medium sm:text-3xl">
            {STREET}
            <br />
            {`${POSTAL_CODE} ${CITY}`}
          </span>
          <span className="text-sm prose">{t('contact.hoursNote')}</span>
          <div className="mt-auto">
            <Button to={MAPS_URL} variant="outline">
              {t('common.cta.openMaps')}
              <ArrowRightIcon size={16} weight="bold" />
            </Button>
          </div>
        </div>
        {consent === 'true' ? (
          <iframe
            title={t('contact.mapTitle')}
            src={MAPS_EMBED_SRC}
            className="h-contact-map w-full rounded-3xl border-0"
          />
        ) : (
          <div className="card flex h-contact-map w-full flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="text-sm prose">
              {t('common.cookieBanner.mapPlaceholder')}
            </p>
            <Button variant="outline" onClick={acceptCookies}>
              {t('common.cookieBanner.accept')}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
