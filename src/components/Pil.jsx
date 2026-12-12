// Pil som inline SVG (ingen unicode-pile i teksten). "hoejre" → "op" er en
// pil skråt op (eksternt link). Arver tekstfarven, er skjult for skærmlæsere.
function Pil({ retning = 'hoejre', className = '' }) {
  return (
    <svg className={`pil ${className}`} viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      {retning === 'op' ? (
        <path d="M3 11l8-8M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="2" />
      ) : (
        <path d="M2 7h9M7 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" />
      )}
    </svg>
  )
}

export default Pil
