import { internt } from '../content'
import Link from '../components/Link'
import Stempelkort from '../components/Stempelkort'

// Intern side (noindex): otte stempelkort pr. A4 (2 x 4) med skærelinjer, så
// ejerne selv kan printe dem. "Til ejerne" vises kun på skærmen. Følger
// /menu/print: knapperne forsvinder ved print, siden er A4-bred på skærmen.
const t = internt.stempelPrint
const ANTAL = 8

function StempelkortPrint() {
  return (
    <div className="overflow-x-auto bg-mint py-8 stempel-print-root">
      <style>{`
        @page {
          size: A4 portrait;
          margin: var(--a4-margin);
        }
      `}</style>

      <div className="mb-6 flex justify-center gap-4 print:hidden">
        <Link to="/" className="inline-flex min-h-(--tap-min) items-center border border-black px-4 font-semibold no-underline">
          {t.back}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="press inline-flex min-h-(--tap-min) items-center bg-black px-4 font-semibold text-mint"
        >
          {t.print}
        </button>
      </div>

      <section aria-labelledby="ejere-titel" className="stempel-ejere print:hidden">
        <h1 id="ejere-titel" className="title-sm">
          {t.ownersHeading}
        </h1>
        <ul>
          {t.owners.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </section>

      <div className="stempel-ark" role="group" aria-label={t.sheetLabel}>
        <div className="stempel-grid">
          {Array.from({ length: ANTAL }, (_, i) => (
            <div key={i} className="stempel-celle">
              <Stempelkort />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StempelkortPrint
