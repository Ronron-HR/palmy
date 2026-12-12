import { bestilling, business, shared, sms } from '../content'
import SmsLink from './SmsLink'

// De to veje til en bestilling, altid i samme rækkefølge: sms (hovedknap) og
// telefon. Sms-knappen åbner bestil-arket (SmsLink); med `pakke` er det
// udfyldt med pakkens nummer og navn.
function Bestil({ pakke = null, className = '' }) {
  return (
    <div className={`order-actions ${className}`}>
      <SmsLink kunSms pakke={pakke} className="btn-fill press no-underline">
        {sms.cta}
      </SmsLink>
      <a
        href={`tel:${business.phoneHref}`}
        className={`${bestilling.smsModtages ? 'btn-line' : 'btn-fill'} btn-lg press no-underline`}
      >
        {shared.ringCta} <span aria-hidden="true">·</span>{' '}
        <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
      </a>
    </div>
  )
}

export default Bestil
