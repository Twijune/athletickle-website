import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import { useLanguage } from '../i18n/LanguageContext'

// Same ribbon, header and footer as MarketingLayout, but without the
// .marketing-site wrapper: its descendant element rules would restyle the
// Tailwind-styled page bodies. The header is static, so <main> needs no offset;
// pages bring their own top padding.
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage()

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-['Archivo_Black'] overflow-x-hidden">
      <SiteHeader copyLocale={locale} showLanguageSwitcher />
      <main id="main">{children}</main>
      <SiteFooter copyLocale={locale} />
    </div>
  )
}
