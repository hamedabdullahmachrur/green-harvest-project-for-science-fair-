import { createContext, useContext, useState, useEffect, useCallback } from 'react'

/* ─── Context ──────────────────────────────────────────────────────────── */
const LanguageContext = createContext(null)

/* ─── Provider ─────────────────────────────────────────────────────────── */
export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    // Restore from localStorage on first load
    return localStorage.getItem('gh_lang') || 'en'
  })

  const setLang = useCallback((l) => {
    setLangState(l)
    localStorage.setItem('gh_lang', l)
    // Update html lang attribute for CSS font-family override
    document.documentElement.lang = l
  }, [])

  const toggle = useCallback(() => {
    setLang(lang === 'en' ? 'bn' : 'en')
  }, [lang, setLang])

  // Sync html lang on mount
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  /**
   * t(obj) — pass a { en: '...', bn: '...' } object, returns correct string.
   * t(obj, 'en') — force a specific language (used for fixed English labels).
   */
  const t = useCallback((obj, forceLang) => {
    if (!obj) return ''
    if (typeof obj === 'string') return obj           // plain string passthrough
    return obj[forceLang ?? lang] ?? obj['en'] ?? ''
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

/* ─── Hook ─────────────────────────────────────────────────────────────── */
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
