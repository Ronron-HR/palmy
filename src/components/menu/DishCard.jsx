import { memo } from 'react'
import { menuText } from '../../content'
import { dishPhotos } from '../../media'
import Picture from '../Picture'
import NumberBadge from './NumberBadge'
import PriceList from './PriceList'

// Menurækken: [nummer] [navn/beskrivelse/note] [pris] [foto, hvis retten har
// et]. 1 px streg under. Menuen er et dokument, ikke kort (stil: .menu-row).
// `choices` vises ikke her — kortets egen note står i `note`.
function DishCard({ dish }) {
  const photo = dishPhotos[dish.number]
  return (
    <div className={`menu-row ${photo ? 'has-photo' : ''}`}>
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

      {photo && (
        <div className="menu-row-photo">
          <Picture id={photo} sizes="(min-width: 768px) 260px, 100vw" className="block h-full w-full object-cover" />
        </div>
      )}
    </div>
  )
}

// memo: MenuSections gen-renderes hver gang den aktive kategori skifter under
// scroll; rækkerne ændrer sig aldrig (`dish` er et fast objekt fra data/menu.ts).
export default memo(DishCard)
