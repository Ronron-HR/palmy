import { memo } from 'react'
import { menuText } from '../../content'
import NumberBadge from './NumberBadge'
import PriceList from './PriceList'

// Menurækken: [nummer] [navn/beskrivelse/note] [pris], 1 px streg under.
// Menuen er et dokument, ikke kort (stil: .menu-row i index.css).
// `choices` vises ikke her — kortets egen note ("Vælg ris eller nudler")
// står i `note`. Choices bruges af /bestilling.
function DishCard({ dish }) {
  return (
    <div className="menu-row">
      <NumberBadge number={dish.number} />

      <div className="flex min-w-0 flex-col gap-(--row-text-gap)">
        <p className="dish-name">
          {dish.name}
          {dish.spicy && <span className="badge-spicy">{menuText.spicy}</span>}
        </p>
        {dish.description && <p className="dish-desc">{dish.description}</p>}
        {dish.note && <p className="choice-tag mt-1 self-start">{dish.note}</p>}
      </div>

      <PriceList dish={dish} />
    </div>
  )
}

// memo: MenuSections gen-renderes hver gang den aktive kategori skifter under
// scroll; rækkerne ændrer sig aldrig (`dish` er et fast objekt fra data/menu.ts).
export default memo(DishCard)
