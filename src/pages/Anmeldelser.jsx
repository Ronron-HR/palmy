import { anmeldelser, google, reviewsWithText } from '../content'
import Layout from '../components/Layout'
import Anmeldelse from '../components/Anmeldelse'
import SideTitel from '../components/SideTitel'

// /anmeldelser: scoren stort i venstre spalte, citaterne ordret til højre.
const withoutText = google.reviews.filter((r) => !r.text).map((r) => r.name)

function Anmeldelser() {
  return (
    <Layout>
      <SideTitel kicker={anmeldelser.eyebrow}>{anmeldelser.heading}</SideTitel>
      <div className="reviews-layout">
        <aside className="score">
          <p className="score-num tabular-nums">{google.rating}</p>
          <p className="score-text">
            på Google · {google.count} anmeldelser
          </p>
          <a href={google.url} target="_blank" rel="noopener" className="link-arrow link-out mt-6">
            {anmeldelser.writeReview}
          </a>
        </aside>
        <div>
          {reviewsWithText.map((review) => (
            <Anmeldelse key={review.name} review={review} variant="side" />
          ))}
          {withoutText.length > 0 && <p className="also-rated">{anmeldelser.alsoRated(withoutText)}</p>}
        </div>
      </div>
    </Layout>
  )
}

export default Anmeldelser
