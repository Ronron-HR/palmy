import { stempel } from '../content'

// Selve stempelkortet, tegnet i sidens trykte stil. Bruges stort på forsiden
// og i 95 mm på /stempelkort/print (målene er cqw, så kortet skalerer med
// sin egen bredde). Felt 1 er trykt som gave; felt 2 til 6 stemples af Palmy.
// Al tekst står i content.js (stempel.card).
const card = stempel.card

function Stempelkort({ className = '' }) {
  return (
    <figure className={`kort ${className}`}>
      <div className="kort-inner">
        <p className="kort-title">{card.title}</p>
        <ol className="kort-fields">
          {Array.from({ length: card.fields }, (_, i) => (
            <li key={i} className={i === 0 ? 'kort-field kort-gift' : 'kort-field'}>
              <span className="sr-only">{card.label(i + 1)}: </span>
              <span className="kort-nr tabular-nums" aria-hidden="true">
                {i + 1}
              </span>
              {i === 0 && <span className="kort-welcome">{card.welcome}</span>}
            </li>
          ))}
        </ol>
        <p className="kort-reward">{card.reward}</p>
        <p className="kort-fine">{card.fine}</p>
        <p className="kort-fine kort-contact tabular-nums">{card.contact}</p>
      </div>
    </figure>
  )
}

export default Stempelkort
