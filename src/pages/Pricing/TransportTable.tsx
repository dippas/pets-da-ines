import { useTranslations } from 'use-intl'
import Label from '../../components/Label'
import { TRANSPORT } from '../../data/pricing'

export default function TransportTable() {
  const t = useTranslations()

  return (
    <div className="mb-16">
      <h2 className="mb-2 text-2xl font-bold text-ink">
        {t('pricing.transportHeading')}
      </h2>
      <p className="mb-6 text-sm text-ink-muted">
        {t('pricing.transportIntro')}
      </p>
      <section
        aria-label={t('pricing.transportHeading')}
        className="card overflow-x-auto"
      >
        <table className="w-full min-w-md border-collapse text-left">
          <thead>
            <tr className="bg-panel">
              <th scope="col" className="px-6 py-4">
                <Label className="block tracking-wider text-ink-muted">
                  {t('pricing.transportRange')}
                </Label>
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-right font-heading text-lg font-semibold"
              >
                {t('pricing.transportOne')}
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-right font-heading text-lg font-semibold"
              >
                {t('pricing.transportBoth')}
              </th>
            </tr>
          </thead>
          <tbody>
            {TRANSPORT.map((id) => (
              <tr key={id} className="border-t border-ink-subtle">
                <td className="px-6 py-4 text-sm text-ink-secondary">
                  {t(`pricing.transport.${id}.range`)}
                </td>
                <td className="px-6 py-4 text-right text-ink-secondary">
                  {t(`pricing.transport.${id}.one`)}
                </td>
                <td className="px-6 py-4 text-right text-ink-secondary">
                  {t(`pricing.transport.${id}.both`)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
