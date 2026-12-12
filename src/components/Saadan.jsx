import { steps } from '../content'
import Bestil from './Bestil'

// "Sådan bestiller du": tre korte linjer og de to bestillingsknapper.
// Linjerne beder om det samme som sms-skabelonen (navn, bestilling, hentetid).
// `actions={false}`, når ring-rækken med de samme knapper følger lige efter.
function Saadan({ id = 'saadan-titel', actions = true }) {
  return (
    <section aria-labelledby={id} className="section how">
      <h2 id={id} className="title-md">
        {steps.heading}
      </h2>
      <div>
        <ol className="how-list">
          {steps.items.map((item) => (
            <li key={item.title}>
              <h3 className="how-title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        {actions && <Bestil className="mt-8" />}
      </div>
    </section>
  )
}

export default Saadan
