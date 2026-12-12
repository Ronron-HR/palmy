import { business, shared, sms } from '../content'
import SmsLink from './SmsLink'

// Bestil-bjælken, kun mobil < 768 px: "Sms bestilling" og "Ring og bestil"
// side om side i bunden, synlig fra start (forsidens topbånd har ingen
// knapper). Sms-knappen åbner bestil-arket uden valgt pakke.
function RingBar() {
  return (
    <div className="ring-bar fixed inset-x-0 bottom-0 z-40 grid h-(--ringbar-height) grid-cols-2 md:hidden">
      <SmsLink className="bar ring-bar-sms no-underline">{sms.ctaShort}</SmsLink>
      <a href={`tel:${business.phoneHref}`} className="bar ring-bar-call no-underline">
        {shared.ringCta}
      </a>
    </div>
  )
}

export default RingBar
