import { forwardRef } from 'react'
import { business, nav, shared, ui } from '../content'
import { usePathname } from '../hooks/usePathname'
import Hero from './Hero'
import Link from './Link'

// Sidens top. variant "full" (kun Forside): header + hero. "compact": header.
// Telefonlinket videresender sin ref, så ring-baren kan se, hvornår nummeret
// er ude af skærmen.

const WORDMARK = { src: '/logo/palmy-ordmaerke-moerk-transparent.svg', width: 1651, height: 493 } // viewBox 825,5 × 246,5

export const Wordmark = ({ className = '', loading }) => (
  <img
    src={WORDMARK.src}
    width={WORDMARK.width}
    height={WORDMARK.height}
    alt={ui.logoAlt}
    loading={loading}
    className={`block h-auto ${className}`}
  />
)

// Fælles header: logo til venstre, links og
// "Ring og bestil" til højre på desktop. Mobil: logo + "Menu"-knappen
// (Navigation.jsx); ring-baren i bunden er telefonen.
export const SiteHeader = forwardRef(function SiteHeader(_, phoneRef) {
  const pathname = usePathname()
  return (
    <header className="site-header">
      <Link to="/" className="no-underline">
        <Wordmark className="w-(--wordmark)" />
      </Link>
      <nav aria-label={ui.navLabel} className="hidden items-center gap-x-8 md:flex">
        {nav
          .filter((item) => item.main)
          .map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="nav-link"
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        <a ref={phoneRef} href={`tel:${business.phoneHref}`} className="btn btn-sm no-underline">
          {shared.ringCta}
        </a>
      </nav>
    </header>
  )
})

// Forsiden: header + hero. Tider og nummer står i heroen; ingen ekstra bånd.
const FullSign = forwardRef(function FullSign(_, phoneRef) {
  return (
    <>
      <SiteHeader />
      <Hero ref={phoneRef} />
    </>
  )
})

const CompactSign = forwardRef(function CompactSign(_, phoneRef) {
  return <SiteHeader ref={phoneRef} />
})

const Skilt = forwardRef(function Skilt({ variant = 'compact' }, phoneRef) {
  return variant === 'full' ? (
    <FullSign ref={phoneRef} />
  ) : (
    <CompactSign ref={phoneRef} />
  )
})

export default Skilt
