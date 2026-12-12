import { bestilling, business, shared, sms } from '../content'
import SmsLink from './SmsLink'

// Bestil-bjælken, kun mobil < 768 px: "Sms bestilling" og "Ring og bestil"
// side om side i bunden, synlig fra start (forsidens topbånd har ingen
// knapper). Sms-knappen åbner bestil-arket uden valgt pakke. Uden sms
// (bestilling.smsModtages false) er der én knap i fuld bredde: "Ring og bestil".
function RingBar() {
  return (
    <div
      className={`ring-bar fixed inset-x-0 bottom-0 z-40 grid md:hidden ${bestilling.smsModtages ? 'grid-cols-2' : 'grid-cols-1'}`}
    >
      <SmsLink kunSms className="bar ring-bar-sms no-underline">
        {sms.ctaShort}
      </SmsLink>
      <a href={`tel:${business.phoneHref}`} className="bar ring-bar-call no-underline">
        {bestilling.smsModtages ? shared.ringCta : sms.cta}{' '}
        {!bestilling.smsModtages && (
          <>
            <span aria-hidden="true">·</span> <span className="tabular-nums">{business.phoneDisplay}</span>
          </>
        )}
      </a>
    </div>
  )
}

export default RingBar
