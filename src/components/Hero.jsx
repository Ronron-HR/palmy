import { danskTid, erSentIAften, naesteAabning } from '../aabning'
import { google, hours, reviewText, sms, top } from '../content'
import { useNu } from '../hooks/useNu'
import SmsLink from './SmsLink'

// Forsidens topbånd: hvad (h1), krogen, næste åbningstid og at det kun er afhentning. Ingen knapper på
// mobil (bundbjælken og fliserne er handlingerne); på computer står scoren og
// sms-knappen til højre. Åbningstiden regnes i browseren (dansk tid); den
// prerenderede HTML viser de faste tider.
function Hero() {
  const nu = useNu()
  const status = nu ? naesteAabning(nu) : { aaben: false, tekst: hours.openFallback }
  // Åbent, men tæt på lukketid: sig, at man kan ringe.
  const ringIAften = status.aaben && nu && erSentIAften(nu)
  const ferie = nu && hours.ferie && danskTid(nu).dato <= hours.ferie.til ? hours.ferie.tekst : null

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
          {status.tekst}
          {ringIAften && ` ${top.lateNow}`}
        </p>
        {ferie && <p className="status-ferie">{ferie}</p>}
        <p className="status-pickup">
          <svg className="status-pin" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d="M6 11S2 7.2 2 4.6a4 4 0 0 1 8 0C10 7.2 6 11 6 11Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="6" cy="4.6" r="1.3" fill="currentColor" />
          </svg>
          {top.pickup}
        </p>
      </div>
      <div className="topband-actions">
        <p className="score-line">
          {reviewText.summary(google)}
          <small>{reviewText.checked(google)}</small>
        </p>
        <SmsLink kunSms className="btn-fill press no-underline">
          {sms.cta}
        </SmsLink>
      </div>
    </section>
  )
}

export default Hero
