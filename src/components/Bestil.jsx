import { business, shared, sms } from '../content'

// De to veje til en bestilling, altid i samme rækkefølge: sms (hovedknap) og
// telefon. Med `pakke` er sms'en udfyldt med pakkens nummer og navn.
function Bestil({ pakke, className = '' }) {
  return (
    <div className={`order-actions ${className}`}>
      <a href={sms.href(pakke ? sms.pakkeBody(pakke) : sms.body)} className="btn-fill press no-underline">
        {sms.cta}
      </a>
      <a href={`tel:${business.phoneHref}`} className="btn-line btn-lg press no-underline">
        {shared.ringCta} <span aria-hidden="true">·</span>{' '}
        <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
      </a>
    </div>
  )
}

export default Bestil
