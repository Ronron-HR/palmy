import { stempel } from '../content'
import Stempelkort from './Stempelkort'

// Stempelkortet på forsiden. Hovedpersonen er selve kortet (typografi og
// tegnet kort, intet foto). Papirbånd i fuld bredde, overskriften øverst,
// kortet til venstre, trin og regler til højre. På mobil: overskrift, intro,
// kort, trin, regler.
function StempelkortSektion() {
  return (
    <section aria-labelledby="stempel-titel" className="section bleed band-paper">
      <div className="band-inner stempel-wrap">
        <div className="stempel-head">
          <h2 id="stempel-titel" className="stempel-h2">
            {stempel.heading}
          </h2>
          <p className="stempel-intro">{stempel.intro}</p>
        </div>
        <Stempelkort className="stempel-kort" />
        <div className="stempel-text">
          <h3 className="stempel-h3">{stempel.stepsHeading}</h3>
          <ol className="how-list">
            {stempel.steps.map((text) => (
              <li key={text}>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <h3 className="stempel-h3 stempel-h3-regler">{stempel.rulesHeading}</h3>
          <ul className="stempel-regler">
            {stempel.rules.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default StempelkortSektion
