import { business, faq, findOs, hours, shared, social, ui } from '../content'
import Layout from '../components/Layout'
import Picture from '../components/Picture'

// /find-os: "Vi ses i Hjortshøj." ved facaden; adresse og tider som en
// tabel; nummeret stort til højre; derunder kortet og spørgsmål og svar.
function FindOs() {
  return (
    <Layout closing="none">
      <section className="visit">
        <h1 className="title-xl visit-title">{findOs.heading}</h1>
        <div className="visit-photo">
          <Picture
            id="facade"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="block h-full w-full object-cover object-(--pos-facade)"
          />
        </div>

        <dl className="info-table">
          <div>
            <dt>Adresse</dt>
            <dd>
              <a href={business.googleMapsUrl} target="_blank" rel="noopener">
                {business.street}
                <br />
                {business.postalCode} {business.city}
              </a>
            </dd>
          </div>
          <div>
            <dt>Åbningstider</dt>
            <dd>
              {hours.daysLong[0].toUpperCase() + hours.daysLong.slice(1)} · {hours.time}
            </dd>
          </div>
          <div>
            <dt>Forudbestilling</dt>
            <dd>Fra kl. {hours.preorderStart.replace(':', '.')} {hours.daysLong}</dd>
          </div>
          <div>
            <dt>Telefon</dt>
            <dd>
              <a href={`tel:${business.phoneHref}`} className="tabular-nums">
                {business.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>

        <div className="visit-call">
          <a href={`tel:${business.phoneHref}`} className="visit-call-big no-underline">
            {shared.ringCta}
            <br />
            <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
          </a>
          <a href={`tel:${business.phoneHref}`} className="btn-line no-underline">
            {shared.ringCta} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="faq section" aria-labelledby="faq-titel">
        <div>
          <h2 id="faq-titel" className="title-md">
            {findOs.qaHeading}
          </h2>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <a href={business.googleMapsUrl} target="_blank" rel="noopener" className="text-link">
              {findOs.mapsCta} ↗
            </a>
            <a href={social.instagram} className="text-link">
              {ui.instagram} ↗
            </a>
            <a href={social.facebook} className="text-link">
              {ui.facebook} ↗
            </a>
          </p>
        </div>
        <div className="faq-list">
          {faq.items.map((item) => (
            <div key={item.question}>
              <h3 className="faq-q">{item.question}</h3>
              <p className="mt-2">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}

export default FindOs
