'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Locale = 'mr' | 'en'
const LocaleContext = createContext<{ locale: Locale; toggleLocale: () => void } | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('mr')
  const toggleLocale = () => setLocale((current) => (current === 'mr' ? 'en' : 'mr'))

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = locale === 'en'
      ? 'KVB Agriculture Service Center | Fertilizers & Crop Care'
      : 'KVB कृषी सेवा केंद्र | खते, कीटकनाशके, बुरशीनाशके'
  }, [locale])

  return <LocaleContext.Provider value={{ locale, toggleLocale }}>{children}</LocaleContext.Provider>
}

export function useLanguage() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
