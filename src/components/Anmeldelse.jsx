import { reviewText } from '../content'

// Én anmeldelse, ordret fra Google (content.js). Ingen datoer eller stjerner.
// variant "side" (Anmeldelser-siden): større citat.
function Anmeldelse({ review, variant = 'forside' }) {
  return (
    <figure className={`review ${variant === 'side' ? 'review-lg' : ''}`}>
      <blockquote className="review-quote">“{review.text}”</blockquote>
      <figcaption className="review-by">
        {review.name} · {reviewText.source}
      </figcaption>
      {review.reply && (
        <p className="reply">
          {reviewText.replyPrefix} “{review.reply}”
        </p>
      )}
    </figure>
  )
}

export default Anmeldelse
