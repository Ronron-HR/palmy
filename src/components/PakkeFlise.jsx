import { menuText, vaeg } from '../content'
import { formatKr } from '../data/menu'
import { SPAR_MIN, spar } from '../data/pakker'
import Picture from './Picture'
import Pil from './Pil'
import SmsLink from './SmsLink'

// Én pakke som flise: foto, "Spar X kr.", hvem den er til, navn, indhold,
// pris og "Bestil". Hele fliser er ét link: uden JavaScript åbner det sms med
// pakkens skabelon, med JavaScript åbner det bestil-arket (SmsLink).
// "Spar" regnes her som enkeltpris minus pakkepris; ingen førpris.
// `detalje` (/pakker): hele indholdet og billedtekst i stedet for kort tekst.
// `indeks`: 0 = høj prioritet (LCP), 1 til 3 = straks (i første skærm), ellers lazy.
function PakkeFlise({ pakke, ugens = false, detalje = false, indeks = 0, niveau = 2 }) {
  const Heading = `h${niveau}`
  const besparelse = spar(pakke)

  return (
    <SmsLink pakke={pakke} className="flise press no-underline">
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
        {pakke.fotoKoekken && <span className="flise-koekken">{vaeg.kitchenPhoto}</span>}
        {ugens && <span className="flise-uge">{vaeg.week}</span>}
        {besparelse >= SPAR_MIN && <span className="flise-spar tabular-nums">{vaeg.save(besparelse)}</span>}
      </span>
      {detalje && <span className="flise-foto-tekst">{pakke.fotoTekst}</span>}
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
        <span className="flise-indhold">{pakke.kort}</span>
      )}
      <span className="flise-fod">
        <span className="flise-pris tabular-nums">{formatKr(pakke.pris)}</span>
        <span className="flise-bestil">
          <span className="flise-bestil-tekst">
            {vaeg.order}
            <span className="sr-only"> {pakke.navn}</span>
          </span>
          <Pil />
        </span>
      </span>
    </SmsLink>
  )
}

export default PakkeFlise
