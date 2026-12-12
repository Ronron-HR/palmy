import { pakkerText, sms } from '../content'
import { formatKr } from '../data/menu'
import { SPAR_MIN, spar } from '../data/pakker'
import SmsLink from './SmsLink'

// Pakkerækken (menukortet): [P1] [navn, hvem den er til, indhold] [pris og
// "Spar X kr."] og et sms-link, som åbner bestil-arket.
// Samme række og hårlinje som menukortets retter (stil: .menu-row), så
// pakker og retter læses som ét kort. `ugens` sætter mærket "Ugens pakke".
function PakkeRow({ pakke, ugens = false, action = true }) {
  return (
    <div className="menu-row pack-row">
      <span className="dish-number tabular-nums">{pakke.nr}</span>

      <div className="pack-name flex min-w-0 flex-col gap-(--row-text-gap)">
        <p className="dish-name">
          {pakke.navn}
          {ugens && <span className="badge-week">{pakkerText.weekMark}</span>}
        </p>
        <p className="pack-for">{pakke.til}</p>
      </div>

      <p className="pack-prices flex flex-col items-end whitespace-nowrap tabular-nums">
        <span className="price pack-price">{formatKr(pakke.pris)}</span>
        {spar(pakke) >= SPAR_MIN && <span className="pack-single">{pakkerText.menuSave(spar(pakke))}</span>}
      </p>

      <ul className="pack-items">
        {pakke.indhold.map((del) => (
          <li key={del.tekst}>{del.tekst}</li>
        ))}
      </ul>

      {action && (
        <SmsLink pakke={pakke} className="pack-sms">
          {sms.rowCta(pakke.nr)}
        </SmsLink>
      )}
    </div>
  )
}

export default PakkeRow
