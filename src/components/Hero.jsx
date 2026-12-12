import { harHentetidIDag, naesteAabning } from '../aabning'
import { google, hours, reviewText, sms, top } from '../content'
import { useNu } from '../hooks/useNu'
import SmsLink from './SmsLink'

// Forsidens topbånd: hvad (h1), krogen og næste åbningstid. Ingen knapper på
// mobil (bundbjælken og fliserne er handlingerne); på computer står scoren og
// sms-knappen til højre. Åbningstiden regnes i browseren (dansk tid); den
// prerenderede HTML viser de faste tider.
function Hero() {
  const nu = useNu()
  const status = nu ? naesteAabning(nu) : { aaben: false, tekst: hours.openFallback }
  // Åbent, men ingen hentetid tilbage i aften: ikke "Bestil til afhentning".
  const opfordring = !status.aaben ? top.preorder : nu && !harHentetidIDag(nu) ? top.lateNow : top.orderNow

  return (
    <section aria-labelledby="hero-titel" className="topband">
      <div>
        <h1 id="hero-titel" className="top-h1">
          <span className="sr-only">Palmy Spisested, </span>
          {top.h1}
        </h1>
        <p className="hook">
          {top.hook} <em>{top.hookSub}</em>
        </p>
        <p className="status" aria-live="polite">
          <span className="status-dot" aria-hidden="true" />
          {status.tekst} {opfordring}
        </p>
      </div>
      <div className="topband-actions">
        <p className="score-line">
          {reviewText.summary(google)}
          <small>{reviewText.checked(google)}</small>
        </p>
        <SmsLink className="btn-fill press no-underline">{sms.cta}</SmsLink>
      </div>
    </section>
  )
}

export default Hero
