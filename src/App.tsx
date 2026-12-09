import { useEffect } from 'react'
import { useLocation, useRoutes } from 'react-router-dom'
import { routes } from './routes'
import { LanguageProvider, detectPreferredLocale, useLanguage } from './i18n/LanguageContext'
import { contentLangFromPath, localeFromPath } from './blog/paths'
import { ExerciseContext, type ExerciseEntry } from './exercises/exercise'
import type { Locale } from './i18n/translations'

// Blog routes pin the locale via the URL; everywhere else the visitor's
// saved/browser preference applies. Runs on every navigation (post-mount,
// so hydration still matches the prerendered HTML). Auto-syncs never
// persist — only an explicit switcher choice does.
function LocaleSync() {
  const { locale, setLocale } = useLanguage()
  const location = useLocation()
  useEffect(() => {
    const target = localeFromPath(location.pathname) ?? detectPreferredLocale()
    if (target !== locale) setLocale(target, { persist: false })
  }, [location.pathname, locale, setLocale])
  // <html lang> follows the page's content: the Finnish legal pages under /fi/
  // are Finnish whatever language the site chrome is in
  useEffect(() => {
    document.documentElement.lang = contentLangFromPath(location.pathname) ?? locale
  }, [location.pathname, locale])
  return null
}

function Pages() {
  return useRoutes(routes)
}

// `exercise` is the one exercise a prerendered /exercises/<slug> page carries.
function App({ initialLocale, exercise = null }: { initialLocale?: Locale; exercise?: ExerciseEntry | null }) {
  return (
    <ExerciseContext.Provider value={exercise}>
      <LanguageProvider initialLocale={initialLocale}>
        <LocaleSync />
        <Pages />
      </LanguageProvider>
    </ExerciseContext.Provider>
  )
}

export default App
