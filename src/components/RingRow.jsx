import { business, ringRow, sms } from '../content'
import SmsLink from './SmsLink'

// "Ring og bestil · 81 75 42 99" med forklaringen ved siden af. Afslutter
// forsiden, menuen og de øvrige sider (Footer).
function RingRow() {
  return (
    <div className="ring-row">
      <a href={`tel:${business.phoneHref}`} className="ring-row-call no-underline">
        {ringRow.lead} <span aria-hidden="true">·</span>{' '}
        <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
      </a>
      <div className="ring-row-text">
        <p>{ringRow.text}</p>
        <SmsLink kunSms className="btn-fill press mt-4 no-underline">{sms.cta}</SmsLink>
      </div>
    </div>
  )
}

export default RingRow
