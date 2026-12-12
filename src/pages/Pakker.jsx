import { hours, pakkerText } from '../content'
import { pakkeGrupper, pakker, pakkerIGruppe } from '../data/pakker'
import { useUgensPakke } from '../hooks/useUgensPakke'
import Bestil from '../components/Bestil'
import Layout from '../components/Layout'
import Link from '../components/Link'
import PakkeRow from '../components/PakkeRow'
import Picture from '../components/Picture'
import Saadan from '../components/Saadan'
import SectionHeader from '../components/menu/SectionHeader'

// /pakker: de faste pakker som rækker i to grupper, med ét stort madbillede
// øverst og "Sådan bestiller du" til sidst. Alt indhold fra data/pakker.ts.
// Billedet er fra den pakke, der har et foto af netop sin egen ret.
const fotoPakke = pakker.find((p) => p.foto === 'and') ?? pakker[0]

function Pakker() {
  const ugens = useUgensPakke()
  return (
    <Layout>
      <header className="page-head pack-head">
        <div>
          <div className="title-pair">
            <h1 className="title-xl">{pakkerText.heading}</h1>
            <p className="title-pair-label">{pakkerText.label}</p>
          </div>
          <p className="page-lead">
            {pakkerText.lead} {hours.line}.
          </p>
          <Bestil className="mt-6" />
        </div>
        <figure className="pack-photo">
          <div className="pack-photo-frame">
            <Picture
              id={fotoPakke.foto}
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="block h-full w-full object-cover"
            />
          </div>
          <figcaption className="caption">
            {fotoPakke.fotoTekst} ({fotoPakke.nr} {fotoPakke.navn})
          </figcaption>
        </figure>
      </header>

      {pakkeGrupper.map((gruppe) => (
        <section key={gruppe.id} aria-labelledby={`${gruppe.id}-titel`} className="cat">
          <SectionHeader id={`${gruppe.id}-titel`} title={gruppe.titel} />
          <ul className="cat-list">
            {pakkerIGruppe(gruppe.id).map((pakke) => (
              <li key={pakke.nr}>
                <PakkeRow pakke={pakke} ugens={pakke.nr === ugens.nr} />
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

      <Saadan actions={false} />
    </Layout>
  )
}

export default Pakker
