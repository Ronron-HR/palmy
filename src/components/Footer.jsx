import { business, hours, shared, social, ui } from '../content'
import Link from './Link'

// Afslutning på alle sider: grøn flade med sidens sidste linje og nummeret,
// derefter adresse, tider og links. id="kontakt", så gamle links til
// /#kontakt stadig lander her. Bunden har plads til ring-baren på mobil.
function Footer({ closing = 'default' }) {
  const c = shared.closing[closing] ?? shared.closing.default
  return (
    <footer id="kontakt" className="site-footer">
      <div className="frame mx-auto">
        <div className="footer-top">
          <div>
            <h2 className="footer-heading">{c.heading}</h2>
            <p className="footer-text">{c.text}</p>
          </div>
          <p className="footer-call">
            <span>{shared.ringCta}</span>
            <a href={`tel:${business.phoneHref}`} className="footer-phone tabular-nums">
              {business.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="footer-meta">
          <p>
            <a href={business.googleMapsUrl} target="_blank" rel="noopener">
              {business.street}
              <br />
              {business.postalCode} {business.city}
            </a>
          </p>
          <p>
            {hours.line}
            <br />
            {hours.preorderShort}
          </p>
          <p>
            <a href={social.instagram}>{ui.instagram}</a>
            <br />
            <a href={social.facebook}>{ui.facebook}</a>
          </p>
          <p>
            <Link to="/anmeldelser">{shared.footerReviews}</Link>
            <br />
            <Link to="/privatliv">{shared.footerPrivacy}</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
