import type { ReactNode } from 'react'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import { useLanguage } from '../i18n/LanguageContext'

export default function MarketingLayout({ children, localized = false }: { children: ReactNode; localized?: boolean }) {
  const { locale } = useLanguage()
  const copyLocale = localized ? locale : 'en'
  return <div className="marketing-site" lang={copyLocale}>
    <SiteHeader copyLocale={copyLocale} showLanguageSwitcher={localized} />
    <main id="main">{children}</main>
    <SiteFooter copyLocale={copyLocale} />
  </div>
}
