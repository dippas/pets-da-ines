import { createContext, type ReactNode, use, useEffect, useState } from 'react'
import { getCookieConsentValue } from 'react-cookie-consent'

export const COOKIE_NAME = 'cookie-consent'

interface CookieConsentState {
  consent: string | undefined
  setConsent: (consent: string) => void
}

interface CookieConsentProviderProps {
  children: ReactNode
}

const CookieConsentContext = createContext<CookieConsentState | null>(null)

export function CookieConsentProvider({
  children,
}: CookieConsentProviderProps) {
  const [consent, setConsent] = useState<string>()

  // read after mount: the prerendered HTML cannot know the visitor's cookie
  useEffect(() => {
    setConsent(getCookieConsentValue(COOKIE_NAME))
  }, [])

  return (
    <CookieConsentContext value={{ consent, setConsent }}>
      {children}
    </CookieConsentContext>
  )
}

export function useCookieConsent() {
  const context = use(CookieConsentContext)
  if (!context) {
    throw new Error('useCookieConsent needs a CookieConsentProvider')
  }
  return context
}
