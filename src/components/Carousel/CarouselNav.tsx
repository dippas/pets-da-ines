import { useTranslations } from 'use-intl'

export default function CarouselNav() {
  const t = useTranslations()

  return (
    <div className="carousel-heading-nav">
      <button
        type="button"
        className="carousel-nav-prev swiper-button-prev"
        aria-label={t('common.carousel.previous')}
      />
      <button
        type="button"
        className="carousel-nav-next swiper-button-next"
        aria-label={t('common.carousel.next')}
      />
    </div>
  )
}
