import { business, footer, home, hours, shared, social, ui } from '../content'
import Link from './Link'
import RingRow from './RingRow'

// Afslutning: ring-rækken (undtagen på sider, der selv har nummeret stort)
// og den mørkegrønne bundbjælke: ordmærket, tre spalter (afhentning, åbent,
// bestil) og links. id="kontakt", så gamle links til /#kontakt stadig lander her.
// Kontrolrapport (Fødevarestyrelsens smiley) er ikke med: UKENDT, om Palmy har en.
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
        <div className="frame mx-auto footer-cols">
          <div>
            <h2 className="footer-h">{footer.pickupHeading}</h2>
            <p>
              {business.street}, {business.postalCode} {business.city}
            </p>
            <a href={business.googleMapsUrl} target="_blank" rel="noopener" className="footer-link">
              {footer.route} <span className="sr-only">(åbner i nyt vindue)</span>
            </a>
          </div>
          <div>
            <h2 className="footer-h">{footer.openHeading}</h2>
            <p>{hours.line}</p>
            <p>{home.footerPreorder}</p>
          </div>
          <div>
            <h2 className="footer-h">{footer.orderHeading}</h2>
            <p>
              <a href={`tel:${business.phoneHref}`} className="footer-link whitespace-nowrap tabular-nums">
                {business.phoneDisplay}
              </a>{' '}
              ({home.footerPhoneNote})
            </p>
            <p>{footer.pickupText}</p>
          </div>
        </div>
        <div className="frame mx-auto footer-bar">
          <Link to="/" className="footer-word no-underline">
            Palmy
          </Link>
          <ul className="footer-links">
            {footer.links.map((link) => (
              <li key={link.href}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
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
