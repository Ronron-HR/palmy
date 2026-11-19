import { business, home, hours, menuText } from '../content'
import Layout from '../components/Layout'
import SideTitel from '../components/SideTitel'
import MenuSections from '../components/menu/MenuSections'

// /menu: sidetitel med tider og nummer → sticky kategori-nav → hele menuen →
// "Udskriv menukortet" → footer. Retter og priser kun fra data/menu.ts.
function MenuPage() {
  return (
    <Layout menuPage closing="menu">
      <SideTitel
        kicker={hours.line}
        lead={
          <>
            {home.menuLead}{' '}
            <a href={`tel:${business.phoneHref}`} className="whitespace-nowrap tabular-nums">
              {business.phoneDisplay}
            </a>
            . {hours.preorderShort}.
          </>
        }
      >
        {menuText.pageHeading}
      </SideTitel>
      <MenuSections />
      <div className="mt-14">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn btn-outline press"
        >
          {menuText.printButton}
        </button>
      </div>
    </Layout>
  )
}

export default MenuPage
