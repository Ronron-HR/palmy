// Sidetitel: stor, tung overskrift og en valgfri indledning (.page-head).
function SideTitel({ children, lead }) {
  return (
    <header className="page-head">
      <h1 className="title-xl">{children}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </header>
  )
}

export default SideTitel
