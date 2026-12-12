import { useEffect, useState } from 'react'
import { business, shared, sms } from '../content'

// Bestil-bar, kun mobil < 768 px: "Sms bestilling" og "Ring og bestil" side
// om side i bunden. Skjult, mens sidens egne bestillingsknapper (forsidens
// første skærm) eller headerens knap er på skærmen; glider op, når de er ude.
// I skjult tilstand er baren `inert` + aria-hidden, så den hverken kan
// fokuseres, klikkes eller læses op.
function RingBar({ targetRef }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = targetRef.current
    if (!target || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting))
    io.observe(target)
    return () => io.disconnect()
  }, [targetRef])

  return (
    <div
      data-visible={visible}
      inert={!visible}
      aria-hidden={visible ? undefined : 'true'}
      className="ring-bar fixed inset-x-0 bottom-0 z-40 grid h-(--ringbar-height) grid-cols-2 md:hidden"
    >
      <a href={sms.href(sms.body)} className="bar ring-bar-sms no-underline">
        {sms.ctaShort}
      </a>
      <a href={`tel:${business.phoneHref}`} className="bar ring-bar-call no-underline">
        {shared.ringCta}
      </a>
    </div>
  )
}

export default RingBar
