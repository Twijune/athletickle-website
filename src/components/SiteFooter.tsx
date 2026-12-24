import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { marketingCopy } from '../i18n/marketingCopy'
import type { Locale } from '../i18n/translations'
import { DISCORD_URL, INSTAGRAM_URL, X_URL } from '../data/marketing'

// Footer shared by every page shell; styles are scoped to .marketing-footer.
export default function SiteFooter({ copyLocale }: { copyLocale: Locale }) {
  const { t } = useLanguage()
  return <footer className="marketing-footer"><Link className="brand" to="/">ATHLETICKLE © 2026</Link><nav aria-label="Footer"><Link to="/about">{marketingCopy[copyLocale].navFounder}</Link><Link to="/privacy">{t('footer.privacy')}</Link><Link to="/terms">{t('footer.terms')}</Link><Link to="/contact">{t('footer.contact')}</Link><a href={DISCORD_URL}>Discord ↗</a><a href={INSTAGRAM_URL}>Instagram ↗</a><a href={X_URL}>X ↗</a></nav></footer>
}
