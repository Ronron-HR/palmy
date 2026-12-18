import { bestilling, menuText, pris, vaeg } from '../content'
import { formatKr } from '../data/menu'
import { flisLinje, flisMaerke, flisNote } from '../prissprog'
import Picture from './Picture'
import Pil from './Pil'
import SmsLink from './SmsLink'

// Én pakke som flise: foto, hvem den er til, navn, linje om hvad man får med
// og hvad det koster (prissprog.js), pris og "Bestil". Hele fliser er ét link:
// uden JavaScript åbner det sms med pakkens skabelon, med JavaScript åbner det
// bestil-arket (SmsLink). Ingen førpris.
// Uden Bestil (bestilling.bestilAktiv false) er flisen ren information: intet
// link, ingen "Bestil". Man ringer (Ring-knapperne og telefonnummeret).
// `detalje` (/pakker): hele indholdet, billedtekst og enkeltpris/pakkepris.
// `indeks`: 0 = høj prioritet (LCP), 1 til 3 = straks (i første skærm), ellers lazy.
function PakkeFlise({ pakke, ugens = false, detalje = false, indeks = 0, niveau = 2 }) {
  const Heading = `h${niveau}`
  const maerke = flisMaerke(pakke)
  const linje = flisLinje(pakke)
  const note = flisNote(pakke)

  const indhold = (
    <>
      <span className="flise-foto">
        <Picture
          id={pakke.foto}
          priority={indeks === 0}
          eager={indeks > 0 && indeks < 4}
          // Flise 2 til 4 står i første skærm, men må ikke tage båndbredde fra flise 1 (LCP).
          lowPriority={indeks > 0 && indeks < 4}
          // Tæt beskæring skal bruge det store billede.
          sizes={pakke.fotoZoom ? '(min-width: 768px) 40vw, 80vw' : '(min-width: 768px) 30vw, 44vw'}
          alt={pakke.fotoTekst}
          className={pakke.fotoZoom ? 'flise-img flise-img-zoom' : 'flise-img'}
          style={{ objectPosition: pakke.fotoPos }}
        />
        {ugens && <span className="flise-uge">{vaeg.week}</span>}
        {maerke && <span className="flise-spar tabular-nums">{maerke}</span>}
      </span>
      {detalje && <span className="flise-foto-tekst">{pakke.fotoTekst}</span>}
      {!detalje && pakke.fotoKoekken && <span className="flise-foto-tekst">{vaeg.kitchenPhoto}</span>}
      <span className="flise-til">{pakke.til}</span>
      <Heading className="flise-navn">
        {pakke.navn}
        {pakke.staerk && <span className="badge-spicy">{menuText.spicy}</span>}
      </Heading>
      {detalje ? (
        <ul className="flise-indhold flise-liste">
          {pakke.indhold.map((del) => (
            <li key={del.tekst}>{del.tekst}</li>
          ))}
        </ul>
      ) : (
        <span className="flise-indhold">
          {linje.tekst}
          {linje.fremhaev && (
            <>
              {' '}
              <b className="flise-med tabular-nums">{linje.fremhaev}</b>
            </>
          )}
        </span>
      )}
      <span className="flise-fod">
        <span className="flise-pris tabular-nums">{formatKr(pakke.pris)}</span>
        {bestilling.bestilAktiv && (
          <span className="flise-bestil">
            <span className="flise-bestil-tekst">
              {vaeg.order}
              <span className="sr-only"> {pakke.navn}</span>
            </span>
            <Pil />
          </span>
        )}
      </span>
      {note && <span className="flise-note tabular-nums">{note}</span>}
      {detalje && (
        <span className="flise-sammenlign tabular-nums">
          <span className="nowrap-del">{pris.enkeltvis(pakke.enkeltpris)}</span>{' '}
          <span className="nowrap-del">{pris.pakkepris(pakke.pris)}</span>
        </span>
      )}
    </>
  )

  return bestilling.bestilAktiv ? (
    <SmsLink pakke={pakke} className="flise press no-underline">
      {indhold}
    </SmsLink>
  ) : (
    <div className="flise">{indhold}</div>
  )
}

export default PakkeFlise
