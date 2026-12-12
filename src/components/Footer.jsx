import { bestilling, business, home, hours, shared, social, ui } from '../content'
import Link from './Link'
import RingRow from './RingRow'

// Afslutning: ring-rækken (undtagen på sider, der selv har nummeret stort)
// og den mørkegrønne bundbjælke med navn, adresse, nummer og links.
// id="kontakt", så gamle links til /#kontakt stadig lander her.
function Footer({ closing = 'default' }) {
  return (
    <>
      {closing !== 'none' && (
        <div className="frame mx-auto">
          <RingRow />
        </div>
      )}
      <footer id="kontakt" className="site-footer">
        <div className="frame mx-auto footer-big-wrap" aria-hidden="true">
          <span className="footer-big">Palmy</span>
        </div>
        <div className="frame mx-auto footer-bar">
          <Link to="/" className="footer-word no-underline">
            Palmy
          </Link>
          <p className="footer-address">
            <a href={business.googleMapsUrl} target="_blank" rel="noopener" className="no-underline">
              {business.street}
            </a>{' '}
            ·{' '}
            <a href={`tel:${business.phoneHref}`} className="whitespace-nowrap no-underline tabular-nums">
              {business.phoneDisplay}
            </a>
            {bestilling.smsHeleUgen && ` (${home.footerPhoneNote})`}
          </p>
          <p className="footer-hours">
            {hours.line}. {home.footerPreorder}.
          </p>
          <ul className="footer-links">
            <li>
              <Link to="/billeder">Billeder</Link>
            </li>
            <li>
              <Link to="/anmeldelser">{shared.footerReviews}</Link>
            </li>
            <li>
              <a href={social.instagram}>{ui.instagram}</a>
            </li>
            <li>
              <a href={social.facebook}>{ui.facebook}</a>
            </li>
            <li>
              <Link to="/privatliv">{shared.footerPrivacy}</Link>
            </li>
          </ul>
        </div>
      </footer>
    </>
  )
}

export default Footer
