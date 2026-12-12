import { pakkerText, sms, top } from '../content'
import { formatKr } from '../data/menu'

// Pakkerækken: [P1] [navn, hvem den er til, indhold] [pris] og et sms-link.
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
        <span className="pack-single">{top.single(pakke.enkeltpris)}</span>
      </p>

      <ul className="pack-items">
        {pakke.indhold.map((del) => (
          <li key={del.tekst}>{del.tekst}</li>
        ))}
      </ul>

      {action && (
        <a href={sms.href(sms.pakkeBody(pakke))} className="pack-sms">
          {sms.rowCta(pakke.nr)}
        </a>
      )}
    </div>
  )
}

export default PakkeRow
