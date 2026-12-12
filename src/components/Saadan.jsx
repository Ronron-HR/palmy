import { bestilling, business, sms, steps } from '../content'
import SmsLink from './SmsLink'

// "Sådan bestiller du": fire trin, derefter sms'en vist linje for linje, og
// de to bestillingsknapper. Sms-eksemplet bruger samme felter som skabelonen
// (navn, bestilling, hentedag). `actions={false}`, når ring-rækken med de
// samme knapper følger lige efter.
function Saadan({ id = 'saadan-titel', actions = true }) {
  return (
    <section aria-labelledby={id} className="section how">
      <div>
        <h2 id={id} className="title-sm">
          {steps.heading}
        </h2>
        <ol className="how-list">
          {steps.items.map((item) => (
            <li key={item.title}>
              <h3 className="how-title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div>
        {bestilling.smsModtages && (
          <p className="sms-preview">
            <small>{steps.previewLabel}</small>
            {steps.preview.join('\n')}
          </p>
        )}
        {actions && (
          <div className="how-actions">
            <SmsLink kunSms className="btn-fill btn-xl press no-underline">
              {sms.cta}
            </SmsLink>
            <a
              href={`tel:${business.phoneHref}`}
              className={`${bestilling.smsModtages ? 'btn-line' : 'btn-fill'} btn-xl press no-underline`}
            >
              {steps.call} <span aria-hidden="true">·</span>{' '}
              <span className="whitespace-nowrap tabular-nums">{business.phoneDisplay}</span>
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

export default Saadan
