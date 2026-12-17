import { anmeldelser, google, hero, historie, home, reviewsWithText, reviewText, stempel, tillid, vaeg } from '../content'
import { pakker, forsideVaeg } from '../data/pakker'
import { forklaring } from '../prissprog'
import { useUgensPakke } from '../hooks/useUgensPakke'
import Afhentning from '../components/Afhentning'
import Anmeldelse from '../components/Anmeldelse'
import EkstraIPosen from '../components/EkstraIPosen'
import Hero from '../components/Hero'
import Layout from '../components/Layout'
import Link from '../components/Link'
import LoopVideo from '../components/LoopVideo'
import PakkeFlise from '../components/PakkeFlise'
import Pil from '../components/Pil'
import Saadan from '../components/Saadan'
import StempelkortSektion from '../components/StempelkortSektion'

// Forside ("pakkevæggen"): topbånd med krog og åbningstid · seks pakker med
// foto, pris og "Spar" synlige samtidig · noget ekstra i posen · sådan
// bestiller du (med sms'en vist) · afhentning · stempelkortet · køkkenet ·
// gæsternes anmeldelser.
// Footeren afslutter; "Ring og bestil"-rækken er erstattet af Sådan bestiller du.
// Det korteste citat, ordret fra Google: kort nok til at stå under pakkevæggen.
const korteste = reviewsWithText.reduce((a, b) => (b.text.length < a.text.length ? b : a))

function Home() {
  const ugens = useUgensPakke()
  return (
    <Layout closing="none">
      <Hero />

      <section aria-labelledby="pakker-titel">
        <h2 id="pakker-titel" className="sr-only">
          {home.packagesHeading}
        </h2>
        <ul className="vaeg">
          {forsideVaeg.map((pakke, i) => (
            <li key={pakke.nr}>
              <PakkeFlise pakke={pakke} ugens={pakke.nr === ugens.nr} indeks={i} />
            </li>
          ))}
        </ul>
        <div className="vaeg-note">
          <Link to="/pakker" className="vaeg-alle no-underline">
            {vaeg.allPackages(pakker.length)} <Pil />
          </Link>
          <div className="tillid">
            <p className="tillid-score tabular-nums">{reviewText.summary(google)}</p>
            <p className="tillid-sub">
              {reviewText.checked(google)} ·{' '}
              <Link to="/anmeldelser" className="text-link link-tap">
                {tillid.allReviews}
              </Link>
            </p>
            <figure className="tillid-citat">
              <blockquote>“{korteste.text}”</blockquote>
              <figcaption>
                {korteste.name} · {reviewText.source}
              </figcaption>
            </figure>
          </div>
          <p className="vaeg-forklaring">{forklaring()}</p>
        </div>
      </section>

      <EkstraIPosen />

      <Saadan />

      <Afhentning />

      {stempel.aktiv && <StempelkortSektion />}

      <section aria-labelledby="koekken-titel" className="section kitchen">
        <figure className="kitchen-media">
          <LoopVideo id="wokRejer" className="kitchen-video" noscriptPoster />
        </figure>
        <div>
          <h2 id="koekken-titel" className="sr-only">
            {home.kitchenHeading}
          </h2>
          <p className="claim">
            {hero.claim[0]}
            <br />
            {hero.claim[1]}
          </p>
          <p className="kitchen-text">
            {historie.short}{' '}
            <Link to="/historien" className="text-link">
              {home.familyLink}
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="gaester-titel" className="section reviews-layout">
        <div className="score">
          <h2 id="gaester-titel" className="title-sm">
            {home.reviewsHeading}
          </h2>
          <p className="score-text">{reviewText.summary(google)}</p>
          <p className="caption">{reviewText.checked(google)}</p>
          <p className="mt-4">
            <a href={google.url} target="_blank" rel="noopener" className="text-link link-tap">
              {anmeldelser.writeReview} <Pil retning="op" />
            </a>
          </p>
        </div>
        <div>
          {reviewsWithText.map((review) => (
            <Anmeldelse key={review.name} review={review} />
          ))}
        </div>
      </section>
    </Layout>
  )
}

export default Home
