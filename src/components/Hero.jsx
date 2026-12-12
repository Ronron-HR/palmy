import { forwardRef } from 'react'
import { naesteAabning } from '../aabning'
import { hours, top } from '../content'
import { formatKr } from '../data/menu'
import { indholdTekst } from '../data/pakker'
import { useNu } from '../hooks/useNu'
import { useUgensPakke } from '../hooks/useUgensPakke'
import Bestil from './Bestil'
import Picture from './Picture'

// Forsidens første skærm: ét stort madbillede til kanten, næste åbningstid,
// ugens pakke med navn, indhold og pris, og de to bestillingsknapper.
// Åbningstid og ugens pakke regnes i browseren (dansk tid); den prerenderede
// HTML viser de faste tider og listens første pakke. Sektionen er ring-barens
// mål: baren kommer, når den er scrollet væk.
const Hero = forwardRef(function Hero(_, ref) {
  const nu = useNu()
  const pakke = useUgensPakke()
  const status = nu ? naesteAabning(nu) : { aaben: false, tekst: hours.openFallback }

  return (
    <section ref={ref} aria-labelledby="hero-titel" className="top">
      <figure className="top-photo">
        <Picture
          id={pakke.foto}
          priority
          sizes="(min-width: 768px) 55vw, 100vw"
          className="block h-full w-full object-cover"
        />
        <figcaption className="top-caption">{pakke.fotoTekst}</figcaption>
      </figure>

      <div className="top-text">
        <h1 id="hero-titel" className="top-h1">
          <span className="sr-only">Palmy Spisested · </span>
          {top.h1}
        </h1>
        <p className="top-status" aria-live="polite">
          {status.tekst} {status.aaben ? top.orderNow : top.preorder}
        </p>

        <div className="top-pack">
          <p className="top-label">
            {top.weekLabel} <span aria-hidden="true">·</span> {pakke.nr}
          </p>
          <h2 className="top-name">{pakke.navn}</h2>
          <p className="top-items">{indholdTekst(pakke)}</p>
          <p className="top-price tabular-nums">
            {formatKr(pakke.pris)} <span className="top-single">{top.single(pakke.enkeltpris)}</span>
          </p>
        </div>

        <Bestil pakke={pakke} />
      </div>
    </section>
  )
})

export default Hero
