import { anmeldelser, google, reviewsWithText } from '../content'
import Layout from '../components/Layout'
import Pil from '../components/Pil'
import Anmeldelse from '../components/Anmeldelse'

// /anmeldelser: scoren stort til venstre, citaterne ordret til højre.
const withoutText = google.reviews.filter((r) => !r.text).map((r) => r.name)

function Anmeldelser() {
  return (
    <Layout>
      <header className="page-head">
        <div className="title-pair">
          <h1 className="title-xl">{anmeldelser.heading}</h1>
          <p className="title-pair-label">{anmeldelser.eyebrow}</p>
        </div>
      </header>
      <div className="reviews-layout">
        <aside className="score">
          <p className="score-num tabular-nums">{google.rating}</p>
          <p className="score-text">på Google · {google.count} anmeldelser</p>
          <a href={google.url} target="_blank" rel="noopener" className="btn-line mt-6 no-underline">
            {anmeldelser.writeReview} <Pil retning="op" />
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
