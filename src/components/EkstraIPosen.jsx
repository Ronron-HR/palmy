import { ekstra, vaeg } from '../content'
import { formatKr } from '../data/menu'
import { SPAR_MIN, spar, tilkoeb } from '../data/pakker'

// "Noget ekstra i posen?": en prisliste (tilkøb fra data/pakker.ts) på fuld
// bredde papirflade. "Spar" regnes som enkeltpris minus pris, når tilkøbet er
// en samling (Snackposen).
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
            const besparelse = t.enkeltpris != null ? spar({ enkeltpris: t.enkeltpris, pris: t.pris }) : 0
            return (
              <li key={t.id}>
                <b>{t.navn}</b>
                <span className="rows-price tabular-nums">{formatKr(t.pris)}</span>
                <span className="rows-text">
                  {t.tekst}
                  {besparelse >= SPAR_MIN && ` ${vaeg.save(besparelse)}`}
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
