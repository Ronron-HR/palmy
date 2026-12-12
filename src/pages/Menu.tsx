import { hours, menuText } from '../content'
import Bestil from '../components/Bestil'
import Layout from '../components/Layout'
import MenuSections from '../components/menu/MenuSections'

// /menu: "Menu | Hele kortet" med tiderne → sticky kategori-nav → hele
// menuen → "Udskriv menukortet" → ring-rækken. Retter og priser kun fra
// data/menu.ts.
function MenuPage() {
  return (
    <Layout menuPage closing="menu">
      <header className="page-head">
        <div className="title-pair">
          <h1 className="title-xl">{menuText.pageHeading}</h1>
          <p className="title-pair-label">{menuText.pageLabel}</p>
        </div>
        <p className="page-lead">
          {hours.line}. {hours.preorderShort}.
        </p>
        <Bestil className="mt-6" />
      </header>
      <MenuSections />
      <div className="mt-14">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-line press"
        >
          {menuText.printButton}
        </button>
      </div>
    </Layout>
  )
}

export default MenuPage
