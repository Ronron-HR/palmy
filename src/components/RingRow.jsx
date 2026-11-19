import { business, ringRow } from '../content'

// "Ring og bestil · 81 75 42 99" med forklaringen ved siden af. Afslutter
// forsiden, menuen og de øvrige sider (Footer).
function RingRow() {
  return (
    <div className="ring-row">
      <a href={`tel:${business.phoneHref}`} className="ring-row-call no-underline">
        {ringRow.lead} <span aria-hidden="true">·</span>{' '}
        <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
      </a>
      <p className="ring-row-text">{ringRow.text}</p>
    </div>
  )
}

export default RingRow
