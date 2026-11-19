import { forwardRef } from 'react'
import { business, hero, hours } from '../content'
import Link from './Link'
import LoopVideo from './LoopVideo'

// Forsidens hero: én grøn flade. Til venstre hvem, hvornår og nummeret; til
// højre wokken over gasblusset fra Palmys eget køkken, i fuld højde og uden
// ramme. Telefonlinket er ring-barens mål (forwardRef).
const Hero = forwardRef(function Hero(_, phoneRef) {
  return (
    <section aria-labelledby="hero-titel" className="hero">
      <div className="hero-copy">
        <p className="hero-kicker">{hero.eyebrow}</p>
        <h1 id="hero-titel" className="hero-title">
          {hero.titleA} <em>{hero.titleB}</em>
        </h1>
        <p className="hero-sub">{hero.sub}</p>

        <dl className="hero-facts">
          <div>
            <dt>Åbent</dt>
            <dd>
              {hours.days} {hours.time}
            </dd>
          </div>
          <div>
            <dt>{hero.phoneCta}</dt>
            <dd>
              <a ref={phoneRef} href={`tel:${business.phoneHref}`} className="hero-phone tabular-nums">
                {business.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>
        <p className="hero-note">{hours.preorderShort}.</p>

        <Link to="/menu" className="btn btn-light mt-10 no-underline">
          {hero.menuCta}
        </Link>
      </div>

      <div className="hero-media">
        <LoopVideo id="wokRejer" eager className="block h-full w-full object-cover object-(--pos-wokVideo)" />
      </div>
    </section>
  )
})

export default Hero
