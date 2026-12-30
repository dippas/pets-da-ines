import { InstagramLogoIcon } from '@phosphor-icons/react/ssr'
import { useTranslations } from 'use-intl'
import { INSTAGRAM_URL } from '../../data/contact'
import Button from '../Button'

export default function InstagramLink() {
  const t = useTranslations()

  return (
    <Button
      to={INSTAGRAM_URL}
      variant="bare"
      className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-white/60"
    >
      <InstagramLogoIcon size={22} weight="light" />
      <span className="sr-only">{t('contact.instagramLabel')}</span>
    </Button>
  )
}
