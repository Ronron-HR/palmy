import { business, faq, findOs, social, ui } from '../content'
import Layout from '../components/Layout'
import Link from '../components/Link'
import Picture from '../components/Picture'
import SideTitel from '../components/SideTitel'

// /find-os: facaden med skiltet er det, man skal kigge efter, så den er
// sidens billede. Derunder adresse, tider og bestilling som fire fakta,
// knappen til kortet og spørgsmål og svar.
function FindOs() {
  const blocks = findOs.blocks.filter((block) => !block.phone)
  return (
    <Layout>
      <SideTitel kicker={findOs.eyebrow}>{findOs.heading}</SideTitel>

      <figure className="facade">
        <Picture
          id="facade"
          priority
          sizes="(min-width: 1360px) 1232px, 100vw"
          className="block h-full w-full object-cover object-(--pos-facade)"
        />
        <figcaption className="caption">
          {business.street}, {business.postalCode} {business.city}
        </figcaption>
      </figure>

      <dl className="facts">
        <div>
          <dt>Adresse</dt>
          <dd>
            {business.street}
            <br />
            {business.postalCode} {business.city}. {findOs.region}
          </dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={`tel:${business.phoneHref}`} className="facts-phone tabular-nums">
              {business.phoneDisplay}
            </a>
            <br />
            {findOs.band.join('. ')}.
          </dd>
        </div>
        {blocks.map((block) => (
          <div key={block.label}>
            <dt>{block.label.replace(':', '')}</dt>
            <dd>{block.text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href={business.googleMapsUrl} target="_blank" rel="noopener" className="btn no-underline">
          {findOs.mapsCta}
        </a>
        <Link to="/anmeldelser" className="link-arrow">
          {findOs.reviewsCta}
        </Link>
      </div>

      <section className="faq section" aria-labelledby="faq-titel">
        <h2 id="faq-titel" className="section-title">
          {findOs.qaHeading}
        </h2>
        <div className="faq-list">
          {faq.items.map((item) => (
            <div key={item.question}>
              <h3 className="faq-q">{item.question}</h3>
              <p className="mt-2">{item.answer}</p>
            </div>
          ))}
          <div>
            <h3 className="faq-q">{findOs.followHeading}</h3>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <a href={social.instagram} className="link-arrow link-out">
                {ui.instagram}
              </a>
              <a href={social.facebook} className="link-arrow link-out">
                {ui.facebook}
              </a>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default FindOs
