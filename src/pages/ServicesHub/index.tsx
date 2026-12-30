import { ArrowRightIcon } from '@phosphor-icons/react/ssr'
import { type CSSProperties, useState } from 'react'
import { A11y, Navigation, Virtual } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useTranslations } from 'use-intl'
import Button from '../../components/Button'
import Img from '../../components/Img'
import Label from '../../components/Label'
import { useLocale } from '../../hooks/useLocale'
import PawBlob from '../../icons/PawBlob'
import { cn } from '../../lib/cn'
import {
  galleryOrder,
  servicePhoto,
  servicePhotoPool,
  servicePhotoSrcSet,
} from '../../lib/servicePhotoPool'
import { pagePath } from '../../routes/paths'
import 'swiper/css'
import 'swiper/css/navigation'

const SERVICE_PHOTO_SIZES =
  '(min-width: 72rem) 32rem, (min-width: 48rem) 46vw, 80vw'
const GALLERY_PHOTO_SIZES =
  '(min-width: 72rem) 17rem, (min-width: 48rem) 23vw, 44vw'
const GALLERY_SKELETON_COLUMNS = [0, 1, 2, 3]

export default function ServicesHub() {
  const t = useTranslations()
  const locale = useLocale()
  const [galleryReady, setGalleryReady] = useState(false)
  const pricingPath = pagePath('pricing', locale)
  const dogWalkingPool = servicePhotoPool('dog-walking')
  const petBoardingPhoto = servicePhoto('pet-boarding')
  const petSittingPhoto = servicePhoto('pet-sitting')
  const dogWalkingPhoto = servicePhoto('dog-walking')
  const dogWalkingGalleryAlt = t.raw(
    'services.dogWalking.galleryAlt',
  ) as Record<number, string>
  const dogWalkingGalleryOrder = galleryOrder('dog-walking')
  const galleryColumns = Array.from(
    { length: Math.floor(dogWalkingGalleryOrder.length / 2) },
    (_, i) => dogWalkingGalleryOrder.slice(i * 2, i * 2 + 2),
  )

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-2 sm:px-8 sm:pt-16">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-ink sm:text-6xl">
          {t('services.hub.heading')}
        </h1>
        <p className="max-w-measure text-lg prose">{t('services.hub.intro')}</p>
      </div>

      <section className="service-section">
        <div className="max-w-measure-lg lg:max-w-none">
          <h2 className="section-heading">{t('services.petBoarding.title')}</h2>
          <p className="mb-4 text-lg prose">
            {t('services.petBoarding.detail1')}
          </p>
          <p className="mb-8 text-lg prose">
            {t('services.petBoarding.detail2')}
          </p>
          <Button to={pricingPath} variant="outline">
            {t('common.cta.seePricing')}
            <ArrowRightIcon size={16} weight="bold" />
          </Button>
        </div>
        <Img
          src={petBoardingPhoto}
          srcSet={servicePhotoSrcSet(petBoardingPhoto)}
          sizes={SERVICE_PHOTO_SIZES}
          alt={t('services.petBoarding.photoAlt')}
          className="service-photo"
        />
      </section>

      <section className="bg-panel">
        <div className="service-section">
          <Img
            src={petSittingPhoto}
            srcSet={servicePhotoSrcSet(petSittingPhoto)}
            sizes={SERVICE_PHOTO_SIZES}
            alt={t('services.petSitting.photoAlt')}
            className="service-photo order-2 lg:order-0"
          />
          <div className="max-w-measure-lg lg:max-w-none">
            <h2 className="section-heading">
              {t('services.petSitting.title')}
            </h2>
            <p className="mb-4 text-lg prose">
              {t('services.petSitting.detail1')}
            </p>
            <p className="mb-4 text-lg prose">
              {t('services.petSitting.detail2')}
            </p>
            <p className="mb-8 text-lg prose">
              {t('services.petSitting.detail3')}
            </p>
            <Button to={pricingPath} variant="outline">
              {t('common.cta.seePricing')}
              <ArrowRightIcon size={16} weight="bold" />
            </Button>
          </div>
        </div>
      </section>

      <section className="service-section">
        <div className="max-w-measure-lg lg:max-w-none">
          <h2 className="section-heading">{t('services.dogWalking.title')}</h2>
          <p className="mb-4 text-lg prose">
            {t('services.dogWalking.detail1')}
          </p>
          <p className="mb-8 text-lg prose">
            {t('services.dogWalking.detail2')}
          </p>
          <Button to={pricingPath} variant="outline">
            {t('common.cta.seePricing')}
            <ArrowRightIcon size={16} weight="bold" />
          </Button>
        </div>
        <Img
          src={dogWalkingPhoto}
          srcSet={servicePhotoSrcSet(dogWalkingPhoto)}
          sizes={SERVICE_PHOTO_SIZES}
          alt={t('services.dogWalking.photoAlt')}
          className="service-photo"
        />
      </section>

      <section className="relative overflow-hidden bg-indigo py-16 sm:py-16">
        <PawBlob
          className="pointer-events-none absolute -top-20 -left-15 size-70 -rotate-6 opacity-15"
          color="var(--color-off-white)"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-10">
            <Label tracking="eyebrow" className="mb-3 text-gold">
              {t('services.dogWalking.galleryEyebrow')}
            </Label>
            <h2 className="text-3xl font-bold text-off-white sm:text-5xl">
              {t('services.dogWalking.galleryHeading')}
            </h2>
          </div>
          <div
            className="swiper-nav-light @container relative"
            style={
              {
                '--swiper-navigation-color': 'var(--color-indigo)',
              } as CSSProperties
            }
          >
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
            <div className="swiper-gallery relative">
              {!galleryReady && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {GALLERY_SKELETON_COLUMNS.map((column) => (
                    <div key={column} className="flex flex-col gap-3">
                      <div className="aspect-3/4 w-full animate-pulse rounded-2xl bg-off-white/10" />
                      <div className="aspect-3/4 w-full animate-pulse rounded-2xl bg-off-white/10" />
                    </div>
                  ))}
                </div>
              )}
              <Swiper
                modules={[Navigation, A11y, Virtual]}
                onSwiper={() => setGalleryReady(true)}
                navigation={{
                  prevEl: '.carousel-nav-prev',
                  nextEl: '.carousel-nav-next',
                  addIcons: false,
                }}
                virtual={{ addSlidesBefore: 1, addSlidesAfter: 1 }}
                spaceBetween={12}
                slidesPerView={2.15}
                breakpoints={{ 768: { slidesPerView: 4 } }}
                a11y={{
                  prevSlideMessage: t('common.carousel.previous'),
                  nextSlideMessage: t('common.carousel.next'),
                }}
                className={cn(!galleryReady && 'invisible')}
              >
                {galleryColumns.map((column, columnIndex) => (
                  <SwiperSlide key={column[0]} virtualIndex={columnIndex}>
                    <div className="flex flex-col gap-3">
                      {column.map((index) => (
                        <Img
                          key={index}
                          src={dogWalkingPool[index]}
                          srcSet={servicePhotoSrcSet(dogWalkingPool[index])}
                          sizes={GALLERY_PHOTO_SIZES}
                          alt={dogWalkingGalleryAlt[index]}
                          width={768}
                          height={1024}
                          className="aspect-3/4 w-full rounded-2xl object-cover"
                        />
                      ))}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
