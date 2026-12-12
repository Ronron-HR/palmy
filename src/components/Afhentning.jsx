import { afhent, business, hours } from '../content'
import Picture from './Picture'

// Afhentning som en fordel: facaden, hvor og hvornår, og at gæsten vælger tiden.
// Ingen tekst om parkering eller letbane (ikke set), ingen løfter om maden.
function Afhentning() {
  return (
    <section aria-labelledby="afhent-titel" className="section afhent">
      <figure className="afhent-foto">
        <Picture id="facade" sizes="(min-width: 768px) 58vw, 100vw" className="afhent-img" />
      </figure>
      <div>
        <h2 id="afhent-titel" className="afhent-titel">
          {afhent.heading}
        </h2>
        <ul className="afhent-rows">
          <li>
            {business.address}{' '}
            <a href={business.googleMapsUrl} target="_blank" rel="noopener" className="text-link link-tap">
              {afhent.route} <span className="sr-only">(åbner i nyt vindue)</span>
            </a>
          </li>
          <li>{hours.line}</li>
          <li>{afhent.choose}</li>
        </ul>
      </div>
    </section>
  )
}

export default Afhentning
