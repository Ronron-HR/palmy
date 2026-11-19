import { forwardRef } from 'react'
import { business, hero, hours } from '../content'
import Link from './Link'
import Picture from './Picture'

// Forsidens første skærm: PALMY i fuld bredde, retterne som et bånd af fotos
// med familiens linje, tiderne mellem to streger og "Hjemmelavet. Hver
// weekend." med nummeret. Sektionen er ring-barens mål: baren kommer, når den
// er scrollet væk.
const Hero = forwardRef(function Hero(_, ref) {
  return (
    <section ref={ref} aria-labelledby="hero-titel" className="hero">
      {/* h1 = navn + hvad og hvor: "Palmy Spisested · Vietnamesisk køkken · Hjortshøj". */}
      <h1 id="hero-titel">
        <span className="hero-word">
          Palmy<span className="sr-only"> Spisested ·</span>
        </span>
        <span className="hero-kicker">{hero.kicker}</span>
      </h1>

      <div className="hero-strip">
        <div className="hero-photo hero-photo-a">
          <Picture id="nudler" priority sizes="(min-width: 768px) 56vw, 60vw" className="block h-full w-full object-cover" />
        </div>
        <div className="hero-photo hero-photo-b">
          <Picture id="and" priority sizes="(min-width: 768px) 40vw, 40vw" className="block h-full w-full object-cover" />
        </div>
        <div className="hero-card">
          <p className="hero-card-text">
            {hero.tagline[0]}
            <br />
            {hero.tagline[1]}
          </p>
          <Link to="/menu" className="btn-line no-underline">
            {hero.menuCta} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <p className="hero-hours">
        <span>
          {hours.days} {hours.time}
        </span>
        <span aria-hidden="true"> · </span>
        <span>Forudbestil fra kl. {hours.preorderStart.replace(':', '.')}</span>
      </p>

      <div className="hero-bottom">
        <div className="hero-photo hero-photo-c">
          <Picture id="foraarsruller" sizes="(min-width: 768px) 50vw, 100vw" className="block h-full w-full object-cover" />
        </div>
        <div className="hero-claim">
          <p>
            {hero.claim[0]}
            <br />
            {hero.claim[1]}
          </p>
          <a href={`tel:${business.phoneHref}`} className="hero-call no-underline">
            {hero.phoneCta} <span aria-hidden="true">·</span>{' '}
            <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  )
})

export default Hero
