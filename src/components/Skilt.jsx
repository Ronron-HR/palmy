import { forwardRef } from 'react'
import { business, nav, shared, ui } from '../content'
import { usePathname } from '../hooks/usePathname'
import Hero from './Hero'
import Link from './Link'

// Ordmærket som i designet: PALMY sat med sidens tunge grotesk.
export const Wordmark = ({ className = '' }) => (
  <span className={`wordmark ${className}`}>
    Palmy<span className="sr-only"> – {ui.logoAlt}</span>
  </span>
)

// Fælles header: ordmærke og links til venstre, "Ring og bestil" til højre
// (desktop). Mobil: ordmærke + "Menu"-knappen (Navigation.jsx); ring-baren i
// bunden er telefonen. Knappens ref er ring-barens mål på undersiderne.
export const SiteHeader = forwardRef(function SiteHeader(_, phoneRef) {
  const pathname = usePathname()
  return (
    <header className="site-header">
      <div className="flex items-center gap-x-10">
        <Link to="/" className="no-underline" aria-current={pathname === '/' ? 'page' : undefined}>
          <Wordmark />
        </Link>
        <nav aria-label={ui.navLabel} className="hidden items-center gap-x-6 md:flex">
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
        </nav>
      </div>
      <a ref={phoneRef} href={`tel:${business.phoneHref}`} className="btn-line btn-line-sm header-call no-underline">
        {shared.ringCta}
      </a>
    </header>
  )
})

// variant "full" (kun Forside): header + hero. "compact": kun header.
const Skilt = forwardRef(function Skilt({ variant = 'compact' }, ref) {
  return variant === 'full' ? (
    <>
      <SiteHeader />
      <Hero ref={ref} />
    </>
  ) : (
    <SiteHeader ref={ref} />
  )
})

export default Skilt
