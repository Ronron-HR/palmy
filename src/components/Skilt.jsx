import { business, nav, ui } from '../content'
import { usePathname } from '../hooks/usePathname'
import Link from './Link'

// Ordmærket som i designet: PALMY sat med sidens tunge grotesk.
export const Wordmark = ({ className = '' }) => (
  <span className={`wordmark ${className}`}>
    Palmy<span className="sr-only">, {ui.logoAlt}</span>
  </span>
)

// Fælles header. Mobil (56 px): ordmærke + "Menu"-knappen (Navigation.jsx).
// Computer (84 px): ordmærke, links og "Ring 81 75 42 99" til højre. Den
// aktive side er understreget.
function Skilt() {
  const pathname = usePathname()
  return (
    <header className="site-header">
      <div className="flex items-center gap-x-10">
        <Link to="/" className="flex min-h-(--tap-min) items-center no-underline" aria-current={pathname === '/' ? 'page' : undefined}>
          <Wordmark />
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
        </nav>
      </div>
      <a href={`tel:${business.phoneHref}`} className="btn-line header-call whitespace-nowrap tabular-nums no-underline">
        {`Ring ${business.phoneDisplay}`}
      </a>
    </header>
  )
}

export default Skilt
