import { useEffect, useRef } from 'react'
import { EMAIL_DOMAIN, EMAIL_USER } from '../data/company'

/**
 * The contact address, written into the DOM only after mount so the
 * prerendered HTML that scrapers read never contains it (check-marketing.mjs
 * enforces this). Until then the link shows `placeholder` and goes to /contact.
 */
export default function ObfuscatedEmail({ placeholder, className }: { placeholder: string; className: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const address = `${EMAIL_USER}@${EMAIL_DOMAIN}`
    el.href = `mailto:${address}`
    el.textContent = address
  }, [])
  return (
    <a ref={ref} href="/contact" className={className}>
      {placeholder}
    </a>
  )
}
