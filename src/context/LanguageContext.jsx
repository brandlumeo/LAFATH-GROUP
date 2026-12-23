import { createContext, useEffect, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'

const STORAGE_KEY = 'lafath_language'

export const LanguageContext = createContext(null)

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'ml' ? 'ml' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage errors in restricted environments
    }

    document.documentElement.lang = language
    document.title = TRANSLATIONS[language].siteTitle
  }, [language])

  const value = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
