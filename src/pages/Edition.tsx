import { Link } from 'react-router-dom'
import MarketingLayout from '../components/MarketingLayout'
import StrengthRoadmap from '../components/StrengthRoadmap'
import ProgramPreview from '../components/ProgramPreview'
import { DISCORD_URL, PARKOUR_PLAY_URL, STRENGTH_PLAY_URL, editions, FOUNDER_BIO, sharedFaq, type Edition as EditionName } from '../data/marketing'
import { editionMeta } from '../seo/meta'
import { useHead } from '../seo/useHead'

export default function Edition({ edition }: { edition: EditionName }) {
  const data = editions[edition]
  const isParkour = edition === 'parkour'
  useHead(editionMeta(edition))
  return <MarketingLayout>
    <section className="marketing-section hero-grid"><div><p className="eyebrow">{data.name} / NOW ON ANDROID</p><h1>{data.title}</h1><p className="lead">{data.description}</p><a className="button primary" href={isParkour ? PARKOUR_PLAY_URL : STRENGTH_PLAY_URL}>Get it on Google Play ↗</a><p className="small-note">New subscribers get a one-month free trial on Google Play. Renews at the price shown unless cancelled before the trial ends.</p></div>{isParkour ? <ProgramPreview /> : <StrengthRoadmap />}</section>
    <section className="marketing-section section-rule"><h2>Built for your training.</h2><div className="feature-grid three-columns">{data.features.map(([title, text], i) => <article key={title}><span className="feature-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="marketing-section section-rule founder-strip"><div><p className="eyebrow">FROM SETUP TO SESSION</p><h2>Make the plan yours.</h2></div><div><p className="lead">Review your exercises. Swap eligible movements for equivalents before saving. Follow the prescribed sets, reps, effort and rest.</p><ul className="detail-list">{data.details.map(text => <li key={text}>{text}</li>)}</ul><p>Export your program through your phone’s share menu. Logging is optional; your generated block is ready to follow.</p></div></section>
    <section className="marketing-section founder-strip section-rule"><div><p className="eyebrow">MIKA / FOUNDER OF ATHLETICKLE</p><h2>Experience behind the programming.</h2></div><div><p className="lead">{FOUNDER_BIO}</p><Link to="/about" className="text-link">Meet Mika →</Link></div></section>
    <section className="marketing-section section-rule offer-section"><div className="offer-number">1<span>MONTH</span></div><div><p className="eyebrow">GOOGLE PLAY TRIAL</p><h2>{isParkour ? 'Try your plan for a month.' : 'Train through your first four-week block.'}</h2><p className="lead">If you’ve never subscribed to this app, choose a monthly or yearly plan and try it free for one month. Google Play shows your renewal price before you confirm.</p><p>Your subscription renews automatically at that price unless you cancel in Google Play before the trial ends. You can still view and log the training you’ve already generated on this phone.</p></div></section>
    <section className="marketing-section section-rule"><h2>Before you start.</h2><div className="faq-list">{[...data.faq, ...sharedFaq].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className="marketing-section beta-cta"><p className="eyebrow">{data.code} / COMMUNITY</p><h2>Bring your questions. Share your progress.</h2><p className="lead">Meet the founder and other athletes on Discord. Follow updates and share what works—and what needs work.</p><a href={DISCORD_URL} className="button primary">Join the community ↗</a><p className="small-note"><Link to={edition === 'parkour' ? '/strength' : '/parkour'}>Explore Athletickle {edition === 'parkour' ? 'Strength' : 'Parkour'} →</Link></p></section>
  </MarketingLayout>
}
