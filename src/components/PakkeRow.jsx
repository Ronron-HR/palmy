import { bestilling, pakkerText, sms } from '../content'
import { formatKr } from '../data/menu'
import { flisLinje, menuNote } from '../prissprog'
import Picture from './Picture'
import SmsLink from './SmsLink'

// Pakkerækken (menukortet): [P1] [foto, navn, hvem den er til, med for] [pris og
// enkeltpris], indholdet og et sms-link, som åbner bestil-arket.
// Samme række og hårlinje som menukortets retter (stil: .menu-row), så
// pakker og retter læses som ét kort. `ugens` sætter mærket "Ugens pakke".
// Uden Bestil (bestilling.bestilAktiv false) står der intet "Bestil pakke".
function PakkeRow({ pakke, ugens = false, action = true }) {
  const linje = flisLinje(pakke)
  return (
    <div className="menu-row pack-row">
      <span className="dish-number tabular-nums">{pakke.nr}</span>

      <div className="pack-name flex min-w-0 gap-3">
        <span className="pack-thumb" aria-hidden="true">
          <Picture
            id={pakke.foto}
            sizes="64px"
            alt=""
            className={pakke.fotoZoom ? 'pack-thumb-img pack-thumb-zoom' : 'pack-thumb-img'}
            style={{ objectPosition: pakke.fotoPos }}
          />
        </span>
        <div className="flex min-w-0 flex-col gap-(--row-text-gap)">
          <p className="dish-name">
            {pakke.navn}
            {ugens && <span className="badge-week">{pakkerText.weekMark}</span>}
          </p>
          <p className="pack-for">{pakke.til}</p>
          {linje.fremhaev && <p className="pack-med tabular-nums">{linje.fremhaev}</p>}
        </div>
      </div>

      <p className="pack-prices flex flex-col items-end whitespace-nowrap tabular-nums">
        <span className="price pack-price">{formatKr(pakke.pris)}</span>
        <span className="pack-single">{menuNote(pakke)}</span>
      </p>

      <ul className="pack-items">
        {pakke.indhold.map((del) => (
          <li key={del.tekst}>{del.tekst}</li>
        ))}
      </ul>

      {action && bestilling.bestilAktiv && (
        <SmsLink pakke={pakke} className="pack-sms">
          {sms.rowCta(pakke.nr)}
        </SmsLink>
      )}
    </div>
  )
}

export default PakkeRow
