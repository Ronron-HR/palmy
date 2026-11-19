import { business, google, historie, home, reviewText, reviewsWithText, shared, steps } from '../content'
import BilledRulle from '../components/BilledRulle'
import Picture from '../components/Picture'
import Layout from '../components/Layout'
import Link from '../components/Link'
import MenuSections from '../components/menu/MenuSections'
import Anmeldelse from '../components/Anmeldelse'

// Forside — hver sektion har én opgave:
//   hero (hvem, hvornår, nummeret) → sådan bestiller du (det usædvanlige: kun
//   telefon, efter nummer) → køkkenet i billeder (appetit) → menukortet (valget)
//   → familien og gæsterne (tillid) → afslutning med nummeret (Footer).
function Home() {
  const [pull] = reviewsWithText
  return (
    <Layout sign="full">
      <section aria-labelledby="bestil-titel" className="order">
        <h2 id="bestil-titel" className="order-title">
          {steps.heading}
        </h2>
        <ol className="order-steps">
          {steps.items.map((text, i) => (
            <li key={text}>
              <span className="order-num" aria-hidden="true">{i + 1}</span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="order-note">{steps.note}</p>
      </section>

      <section aria-labelledby="rulle-titel" className="kitchen bleed">
        <div className="kitchen-head">
          <h2 id="rulle-titel" className="section-title">
            {shared.rollHeading}
          </h2>
          <Link to="/billeder" className="link-arrow">
            {home.allPhotos}
          </Link>
        </div>
        <BilledRulle label={shared.rollHeading} />
      </section>

      <section aria-labelledby="menu-titel" className="section">
        <div className="section-head">
          <h2 id="menu-titel" className="section-title">
            {home.menuHeading}
          </h2>
          <p className="section-lead">
            {home.menuLead}{' '}
            <a href={`tel:${business.phoneHref}`} className="whitespace-nowrap tabular-nums">
              {business.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <MenuSections />
      </section>

      <section aria-labelledby="familie-titel" className="family section">
        <div className="family-photo">
          <Picture
            id="spisesal"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="block h-full w-full object-cover"
          />
        </div>
        <div className="family-body">
          <h2 id="familie-titel" className="section-title">
            {historie.h2}
          </h2>
          <p className="family-text">
            {home.family} <Link to="/historien">{home.familyLink}</Link>
          </p>
          {pull && (
            <div className="family-review">
              <p className="family-score">{reviewText.summary(google)}</p>
              <Anmeldelse review={pull} />
              <Link to="/anmeldelser" className="link-arrow">
                {home.allReviews}
              </Link>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}

export default Home
