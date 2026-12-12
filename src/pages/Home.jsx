import { anmeldelser, google, hero, home, reviewsWithText, reviewText, shared } from '../content'
import { forsidePakker } from '../data/pakker'
import { useUgensPakke } from '../hooks/useUgensPakke'
import Anmeldelse from '../components/Anmeldelse'
import BilledRulle from '../components/BilledRulle'
import Layout from '../components/Layout'
import Link from '../components/Link'
import PakkeRow from '../components/PakkeRow'
import Saadan from '../components/Saadan'

// Forside: ugens pakke i første skærm (Hero) · tre pakker som rækker ·
// "Sådan bestiller du" · køkkenet (billedrullen og familien) · gæsternes
// anmeldelser med link til Google · ring-rækken (Footer).
function Home() {
  const ugens = useUgensPakke()
  return (
    <Layout sign="full">
      <section aria-labelledby="pakker-titel" className="section">
        <div className="title-pair">
          <h2 id="pakker-titel" className="title-xl">
            {home.packagesHeading}
          </h2>
          <p className="title-pair-label">{home.packagesLabel}</p>
        </div>
        <ul className="selected pack-list">
          {forsidePakker.map((pakke) => (
            <li key={pakke.nr}>
              <PakkeRow pakke={pakke} ugens={pakke.nr === ugens.nr} />
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/pakker" className="btn-line no-underline">
            {home.allPackages} <span aria-hidden="true">→</span>
          </Link>
          <Link to="/menu" className="btn-line no-underline">
            {home.fullMenu} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Saadan />

      <section aria-labelledby="rulle-titel" className="section">
        <div className="title-pair">
          <h2 id="rulle-titel" className="title-xl">
            {home.kitchenHeading}
          </h2>
          <p className="title-pair-label">{shared.rollHeading}</p>
        </div>
        <p className="tagline mt-6">{hero.claim.join(' ')}</p>
        <p className="kitchen-text">
          {home.family}{' '}
          <Link to="/historien" className="text-link">
            {home.familyLink}
          </Link>
        </p>
        <div className="mt-8">
          <BilledRulle label={shared.rollHeading} />
        </div>
      </section>

      <section aria-labelledby="gaester-titel" className="section reviews-layout">
        <div className="score">
          <h2 id="gaester-titel" className="title-md">
            {home.reviewsHeading}
          </h2>
          <p className="score-text">{reviewText.summary(google)}</p>
          <p className="caption">{reviewText.checked(google)}</p>
          <p className="mt-6 flex flex-col items-start gap-3">
            <a href={google.url} target="_blank" rel="noopener" className="btn-line no-underline">
              {anmeldelser.writeReview} <span aria-hidden="true">↗</span>
            </a>
            <Link to="/anmeldelser" className="text-link">
              {home.allReviews}
            </Link>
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
