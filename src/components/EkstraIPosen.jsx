import { ekstra } from '../content'
import { formatKr } from '../data/menu'
import { tilkoeb } from '../data/pakker'
import { tilkoebNote } from '../prissprog'

// "Noget ekstra i posen?": en prisliste (tilkøb fra data/pakker.ts) på fuld
// bredde papirflade. Forskellen til enkeltpriserne regnes, når tilkøbet er en
// samling (Snackposen).
function EkstraIPosen() {
  return (
    <section aria-labelledby="ekstra-titel" className="section bleed band-paper">
      <div className="band-inner ekstra-wrap">
        <div>
          <h2 id="ekstra-titel" className="title-sm">
            {ekstra.heading}
          </h2>
          <p className="h2-sub">{ekstra.sub}</p>
        </div>
        <ul className="rows">
          {tilkoeb.map((t) => {
            const forskel = t.enkeltpris != null ? tilkoebNote(t.enkeltpris, t.pris) : ''
            return (
              <li key={t.id}>
                <b>{t.navn}</b>
                <span className="rows-price tabular-nums">{formatKr(t.pris)}</span>
                <span className="rows-text">
                  {t.tekst}
                  {forskel && ` ${forskel}`}
                  {t.kunMedHovedret && ` ${ekstra.onlyWithMain}`}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default EkstraIPosen
