import { forwardRef } from 'react'
import { hero, hours } from '../content'
import Link from './Link'
import Picture from './Picture'

// Forsidens første skærm: PALMY i fuld bredde, retterne som et bånd af fotos
// med familiens linje, tiderne mellem to streger og "Hjemmelavet. Hver
// weekend." Sektionen er ring-barens mål: baren kommer, når den er scrollet væk.
const Hero = forwardRef(function Hero(_, ref) {
  return (
    <section ref={ref} aria-labelledby="hero-titel" className="hero">
      <h1 id="hero-titel" className="hero-word">
        Palmy<span className="sr-only"> Spisested</span>
      </h1>
      <p className="hero-kicker">{hero.kicker}</p>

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
        <p className="hero-claim">
          {hero.claim[0]}
          <br />
          {hero.claim[1]}
        </p>
      </div>
    </section>
  )
})

export default Hero
