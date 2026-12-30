import { InstagramLogoIcon } from '@phosphor-icons/react/ssr'
import { useTranslations } from 'use-intl'
import { INSTAGRAM_URL } from '../../data/contact'

export default function InstagramLink() {
  const t = useTranslations()

  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
      className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-white/60"
    >
      <InstagramLogoIcon size={22} weight="light" />
      <span className="sr-only">{t('contact.instagramLabel')}</span>
    </a>
  )
}
