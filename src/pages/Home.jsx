import { home, shared } from '../content'
import { SECTIONS, dishesByNumber, getDishesBySection } from '../data/menu'
import BilledRulle from '../components/BilledRulle'
import Layout from '../components/Layout'
import Link from '../components/Link'
import DishCard from '../components/menu/DishCard'

// Forside: PALMY og retterne i første skærm (Hero) · "Menu | Udvalgte retter"
// med links til kortets kategorier · billedrullen · ring-rækken (Footer).
const selected = home.selected.map((n) => dishesByNumber.get(n))
const categories = SECTIONS.filter((s) => getDishesBySection(s.id).length > 0)

function Home() {
  return (
    <Layout sign="full">
      <section aria-labelledby="udvalgte-titel" className="section">
        <div className="title-pair">
          <h2 id="udvalgte-titel" className="title-xl">
            {home.selectedHeading}
          </h2>
          <p className="title-pair-label">{home.selectedLabel}</p>
        </div>
        <nav aria-label="Menukortets kategorier" className="cat-links">
          {categories.map((s) => (
            <Link key={s.id} to={`/menu#${s.id}`}>
              {s.title}
            </Link>
          ))}
        </nav>
        <ul className="selected">
          {selected.map((dish) => (
            <li key={dish.id}>
              <DishCard dish={dish} />
            </li>
          ))}
        </ul>
        <Link to="/menu" className="btn-line mt-8 no-underline">
          {home.fullMenu} <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section aria-labelledby="rulle-titel" className="section">
        <div className="title-pair">
          <h2 id="rulle-titel" className="title-xl">
            Køkkenet
          </h2>
          <p className="title-pair-label">{shared.rollHeading}</p>
        </div>
        <div className="mt-8">
          <BilledRulle label={shared.rollHeading} />
        </div>
      </section>
    </Layout>
  )
}

export default Home
