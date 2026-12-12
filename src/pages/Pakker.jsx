import { pakkerText } from '../content'
import { pakkeGrupper, pakkerIGruppe } from '../data/pakker'
import { useUgensPakke } from '../hooks/useUgensPakke'
import EkstraIPosen from '../components/EkstraIPosen'
import Layout from '../components/Layout'
import Link from '../components/Link'
import PakkeFlise from '../components/PakkeFlise'
import Saadan from '../components/Saadan'
import SectionHeader from '../components/menu/SectionHeader'

// /pakker: de faste pakker som fliser i to grupper med hele indholdet og en
// billedtekst, derefter noget ekstra i posen og sådan bestiller du. Alt
// indhold fra data/pakker.ts.
function Pakker() {
  const ugens = useUgensPakke()
  let indeks = 0
  return (
    <Layout closing="none">
      <header className="page-head">
        <div className="title-pair">
          <h1 className="title-xl">{pakkerText.heading}</h1>
          <p className="title-pair-label">{pakkerText.label}</p>
        </div>
        <p className="page-lead">{pakkerText.lead}</p>
      </header>

      {pakkeGrupper.map((gruppe) => (
        <section key={gruppe.id} aria-labelledby={`${gruppe.id}-titel`} className="cat">
          <SectionHeader id={`${gruppe.id}-titel`} title={gruppe.titel} />
          <ul className="vaeg vaeg-side">
            {pakkerIGruppe(gruppe.id).map((pakke) => (
              <li key={pakke.nr}>
                <PakkeFlise pakke={pakke} ugens={pakke.nr === ugens.nr} detalje indeks={indeks++} niveau={3} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="pack-note">
        {pakkerText.choose}{' '}
        <Link to="/menu#hovedretter" className="text-link">
          {pakkerText.chooseLink}
        </Link>
      </p>

      <EkstraIPosen />
      <Saadan />
    </Layout>
  )
}

export default Pakker
