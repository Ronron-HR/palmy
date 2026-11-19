// Kategorititel: kondenseret grotesk med en tynd streg, der løber til højre.
// Undertitlen står under i kursiv (stil: .cat-head i index.css).
function SectionHeader({ id, title, note, level = 2 }) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <div className="cat-head">
      <div className="flex items-center gap-4">
        <Heading id={id} className="cat-title">
          {title}
        </Heading>
        {/* Streg som border (ikke baggrund), så den også kommer med på print. */}
        <span aria-hidden="true" className="flex-1 border-t border-rule" />
      </div>
      {note && <p className="cat-note">{note}</p>}
    </div>
  )
}

export default SectionHeader
