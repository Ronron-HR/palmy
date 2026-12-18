import { Fragment } from 'react'
import { bestilling, ui } from '../content'
import { hasNavigated, usePathname } from '../hooks/usePathname'
import { MobileMenu } from './Navigation'
import Skilt from './Skilt'
import Footer from './Footer'
import RingBar from './RingBar'
import { BestilProvider } from './BestilArk'

// Uden Bestil (bestilling.bestilAktiv false) er der intet bestil-ark på siden,
// og links virker som almindelige links (SmsLink uden provider).
const ArkRamme = bestilling.bestilAktiv ? BestilProvider : Fragment

// Fælles ramme om alle offentlige sider:
//   header → indhold → footer, plus "Menu"-knap/overlay og bestil-bjælke på
//   mobil. BestilProvider holder bestil-arket, som alle sms-links åbner.
// <main id="indhold"> er målet for "Spring til indhold" og for fokus efter
// sideskift (Link.jsx).
function Layout({ children, closing = 'default' }) {
  const pathname = usePathname()

  return (
    <div key={pathname} className={hasNavigated() ? 'site page' : 'site'}>
      <ArkRamme>
        <a
          href="#indhold"
          className="sr-only z-30 bg-black px-4 py-2 text-mint no-underline focus:not-sr-only focus:absolute focus:top-3 focus:left-4"
        >
          {ui.skipLink}
        </a>
        <div className="frame relative mx-auto">
          <MobileMenu />
          <Skilt />
          <main id="indhold">{children}</main>
        </div>
        <Footer closing={closing} />
        <RingBar />
      </ArkRamme>
    </div>
  )
}

export default Layout
