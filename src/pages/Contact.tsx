import { COMPANY, COMPANY_COUNTRY } from '../data/company'
import BlogLayout from '../components/BlogLayout'
import ObfuscatedEmail from '../components/ObfuscatedEmail'
import { DISCORD_URL } from '../data/marketing'
import { contactMeta } from '../seo/meta'
import { useHead } from '../seo/useHead'

export default function Contact() {
  useHead(contactMeta())

  return (
    <BlogLayout>
      <article className="container mx-auto px-8 py-16 max-w-3xl">
        <p className="text-xs tracking-[0.3em] font-['Space_Mono'] text-[#D1622A] mb-4">GET IN TOUCH</p>
        <h1 className="text-4xl md:text-6xl tracking-tight leading-[1.05] mb-6">CONTACT</h1>
        <div className="w-16 h-1 bg-[#D1622A] mb-12" />

        <p className="font-['Space_Mono'] text-white/70 leading-relaxed mb-10 max-w-xl">
          The Discord is where it happens — community, questions, and launch updates. For formal,
          legal, or press matters, email us.
        </p>

        <p className="font-['Space_Mono'] text-sm text-white/70 mb-10">
          {COMPANY} — {COMPANY_COUNTRY}
        </p>

        <div className="grid sm:grid-cols-2 gap-px bg-white/10 mb-12">
          {/* Discord */}
          <div className="bg-[#0a0a0a] p-10">
            <h2 className="text-xl tracking-wide mb-4">DISCORD</h2>
            <p className="text-sm font-['Space_Mono'] text-white/50 leading-relaxed mb-6">
              Join the community and get launch updates first.
            </p>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-white text-[#0a0a0a] text-sm tracking-[0.1em] font-bold hover:bg-[#D1622A] transition-colors"
            >
              JOIN THE DISCORD
            </a>
          </div>

          {/* Email */}
          <div className="bg-[#0a0a0a] p-10">
            <h2 className="text-xl tracking-wide mb-4">EMAIL</h2>
            <p className="text-sm font-['Space_Mono'] text-white/50 leading-relaxed mb-6">
              For formal, legal, or press enquiries.
            </p>
            <ObfuscatedEmail
              placeholder="Loading email…"
              className="text-[#D1622A] font-['Space_Mono'] underline underline-offset-4 hover:text-[#E07B45] transition-colors break-all"
            />
          </div>
        </div>
      </article>
    </BlogLayout>
  )
}
