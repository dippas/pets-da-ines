import { useTranslations } from 'use-intl'
import Button from '../Button'
import Label from '../Label'
import PageHeading from '../PageHeading'

interface ErrorMessageProps {
  eyebrow: string
  heading: string
  body: string
  homePath: string
  showHomeLink?: boolean
}

export default function ErrorMessage({
  eyebrow,
  heading,
  body,
  homePath,
  showHomeLink = true,
}: ErrorMessageProps) {
  const t = useTranslations()

  return (
    <div className="mx-auto flex flex-1 max-w-6xl flex-col items-center justify-center px-4 py-12 text-center sm:px-8">
      <Label tracking="eyebrow" className="mb-4">
        {eyebrow}
      </Label>
      <PageHeading>{heading}</PageHeading>
      <p className="mx-auto mb-8 max-w-measure text-lg prose">{body}</p>
      {showHomeLink && (
        <Button variant="solid" to={homePath}>
          {t('error.backHome')}
        </Button>
      )}
    </div>
  )
}
