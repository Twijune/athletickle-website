import { Link, useLocation } from 'react-router-dom'
import MobileMenu from './MobileMenu'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '../i18n/LanguageContext'
import { marketingCopy } from '../i18n/marketingCopy'
import type { Locale } from '../i18n/translations'
import { blogPath, localeFromPath } from '../blog/paths'

const SKIP_LINK: Partial<Record<Locale, string>> = { fr: 'Aller au contenu', de: 'Zum Inhalt', es: 'Ir al contenido' }

// Skip link, launch ribbon and header shared by every page shell. Its styles in
// index.css are scoped to these classes, so it renders the same inside
// .marketing-site and inside the blog wrapper.
export default function SiteHeader({ copyLocale, showLanguageSwitcher }: { copyLocale: Locale; showLanguageSwitcher: boolean }) {
  const { locale, t } = useLanguage()
  const { pathname } = useLocation()
  const c = marketingCopy[copyLocale]
  const blogHref = blogPath(locale)
  const navItems = [
    { label: 'Parkour', href: '/parkour' },
    { label: 'Strength', href: '/strength' },
    { label: c.navFounder, href: '/about' },
    { label: t('nav.blog'), href: blogHref },
  ]
  // Blog index and posts in any locale count as the Blog section.
  const isCurrent = (href: string) => pathname === href || (href === blogHref && localeFromPath(pathname) !== null)
  return <>
    <a className="skip-link" href="#main">{SKIP_LINK[copyLocale] ?? 'Skip to content'}</a>
    <a className="launch-strip" href="/#download">{c.launchStatus}</a>
    <header className="marketing-header">
      <Link to="/" className="brand"><img src="/athletickle-favicon-256.png" width="42" height="42" alt="" /><span>ATHLETICKLE</span></Link>
      <nav className="desktop-links" aria-label="Main navigation">{navItems.map(item => <Link key={item.href} to={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</Link>)}</nav>
      <div className="header-actions">{showLanguageSwitcher && <LanguageSwitcher />}<MobileMenu navItems={navItems} /></div>
    </header>
  </>
}
