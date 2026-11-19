// Sidetitel på undersiderne: en lille linje over en stor serif-titel og en
// valgfri indledning (stil: .page-head i index.css).
function SideTitel({ kicker, children, lead, className = '' }) {
  return (
    <header className={`page-head ${className}`}>
      {kicker && <p className="page-kicker">{kicker}</p>}
      <h1 className="page-h1">{children}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </header>
  )
}

export default SideTitel
