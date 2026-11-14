// Palmer i heroen, tegnet som SVG i samme silhuet-stil som Palmys logo.
//
// Stammer og ø står stille i ét SVG. Hvert palmeblad er sit eget lille,
// absolut placerede SVG, som svajer om kronen med en CSS-transform-animation
// (index.css: .palm-frond, .palm-crown). Transform på et HTML-element kører på
// compositoren uden hovedtråd, mens animerede SVG-børn (<path>) ville
// genberegne style og male om hver frame. Varighed og forsinkelse sættes som
// almindelige inline-egenskaber: via var() i animation-shorthanden måtte
// browseren gen-evaluere alle 50 animationer på hovedtråden ca. 40 gange i
// sekundet. Bladene har hver deres takt og udsving, så spidserne bevæger sig
// mest, som i en jævn vind.
//
// Geometrien regnes ud én gang, når modulet indlæses — ikke ved render.

const VIEWBOX = 420 // alle koordinater nedenfor er i en 420 × 420-tegning
const BOUNDS_PADDING = 1.5 // luft omkring hvert blad, så kanten ikke klippes

const round = (value) => Math.round((Number.isFinite(value) ? value : 0) * 10) / 10
const percent = (value) => `${Math.round((value / VIEWBOX) * 10000) / 100}%`

// Et blad fra kronen i retning `angle` (grader, −90 = lige op). Ribben buer op
// og hænger så ned mod spidsen (vandrette blade hænger mest); småbladene er
// smalle og fyldte, vinklet mod spidsen og længst på midten.
const LEAFLETS_PER_FROND = 13
const MIN_FROND_LENGTH = 1

function buildFrond(crown, { angle, length: requestedLength }) {
  const length = Math.max(requestedLength, MIN_FROND_LENGTH)
  const radians = (angle * Math.PI) / 180
  const direction = { x: Math.cos(radians), y: Math.sin(radians) }
  const droop = 0.18 + 0.32 * Math.abs(direction.x)

  // Alle punkter registreres, så bladets afgrænsning kan beregnes: en Bézier-
  // kurve ligger altid inden for sine kontrolpunkter.
  const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  const point = (x, y) => {
    box.minX = Math.min(box.minX, x)
    box.maxX = Math.max(box.maxX, x)
    box.minY = Math.min(box.minY, y)
    box.maxY = Math.max(box.maxY, y)
    return `${round(x)} ${round(y)}`
  }

  const start = crown
  const control = { x: crown.x + direction.x * length * 0.55, y: crown.y + direction.y * length * 0.55 - length * 0.16 }
  const tip = { x: crown.x + direction.x * length, y: crown.y + direction.y * length + length * droop }

  const at = (t) => {
    const u = 1 - t
    return {
      x: u * u * start.x + 2 * u * t * control.x + t * t * tip.x,
      y: u * u * start.y + 2 * u * t * control.y + t * t * tip.y,
    }
  }
  const tangent = (t) => {
    const dx = 2 * (1 - t) * (control.x - start.x) + 2 * t * (tip.x - control.x)
    const dy = 2 * (1 - t) * (control.y - start.y) + 2 * t * (tip.y - control.y)
    const size = Math.hypot(dx, dy) || 1
    return { x: dx / size, y: dy / size }
  }

  // Ribben som en spids, fyldt form: bred ved kronen, tynd i spidsen.
  const ribWidth = length * 0.035
  const t0 = tangent(0)
  let d =
    `M${point(start.x - t0.y * ribWidth, start.y + t0.x * ribWidth)}` +
    `Q${point(control.x, control.y)} ${point(tip.x, tip.y)}` +
    `Q${point(control.x, control.y - ribWidth)} ${point(start.x + t0.y * ribWidth, start.y - t0.x * ribWidth)}Z`

  for (let i = 0; i < LEAFLETS_PER_FROND; i++) {
    const t = 0.12 + (i / (LEAFLETS_PER_FROND - 1)) * 0.8
    const base = at(t)
    const along = tangent(t)
    const leafletLength = length * (0.12 + 0.3 * Math.sin(Math.PI * Math.min(t * 1.05, 1)))
    for (const side of [1, -1]) {
      // vinkelret på ribben, vippet mod spidsen, med lidt tyngde nedad
      let dx = -along.y * side + along.x * 0.9
      let dy = along.x * side + along.y * 0.9 + 0.35
      const size = Math.hypot(dx, dy) || 1
      dx /= size
      dy /= size
      const halfWidth = leafletLength * 0.13
      const midX = base.x + dx * leafletLength * 0.42 + along.x * leafletLength * 0.1
      const midY = base.y + dy * leafletLength * 0.42 + along.y * leafletLength * 0.1
      const endX = base.x + dx * leafletLength
      const endY = base.y + dy * leafletLength
      d +=
        `M${point(base.x, base.y)}` +
        `Q${point(midX - dy * halfWidth, midY + dx * halfWidth)} ${point(endX, endY)}` +
        `Q${point(midX + dy * halfWidth, midY - dx * halfWidth)} ${point(base.x, base.y)}Z`
    }
  }

  const x = round(box.minX - BOUNDS_PADDING)
  const y = round(box.minY - BOUNDS_PADDING)
  const width = round(box.maxX - box.minX + 2 * BOUNDS_PADDING)
  const height = round(box.maxY - box.minY + 2 * BOUNDS_PADDING)
  return {
    d,
    viewBox: `${x} ${y} ${width} ${height}`,
    // Placering som procent af palmens tegning, så den følger palmens bredde.
    frame: { left: percent(x), top: percent(y), width: percent(width), height: percent(height) },
    origin: `${round(((crown.x - x) / width) * 100)}% ${round(((crown.y - y) / height) * 100)}%`,
  }
}

// Stammen: let buet og smal mod toppen, fra foden til kronen.
function buildTrunk(foot, crown, { baseWidth, topWidth, bend }) {
  const midX = (foot.x + crown.x) / 2 + bend
  const midY = (foot.y + crown.y) / 2
  const halfMid = (baseWidth + topWidth) / 2
  return (
    `M${round(foot.x - baseWidth)} ${round(foot.y)}` +
    `Q${round(midX - halfMid)} ${round(midY)} ${round(crown.x - topWidth)} ${round(crown.y)}` +
    `L${round(crown.x + topWidth)} ${round(crown.y)}` +
    `Q${round(midX + halfMid)} ${round(midY)} ${round(foot.x + baseWidth)} ${round(foot.y)}Z`
  )
}

// Hvert blad: retning, længde, udsving (grader) og varighed af én svajning (s).
const LARGE_PALM = {
  crown: { x: 196, y: 168 },
  foot: { x: 176, y: 404 },
  trunk: { baseWidth: 11, topWidth: 6, bend: -14 },
  crownSeconds: 6.2,
  fronds: [
    { angle: -176, length: 150, sway: 5.5, seconds: 4.6 },
    { angle: -152, length: 168, sway: 4.5, seconds: 5.3 },
    { angle: -128, length: 150, sway: 3.5, seconds: 4.1 },
    { angle: -104, length: 128, sway: 3, seconds: 5.8 },
    { angle: -80, length: 132, sway: 3, seconds: 4.4 },
    { angle: -56, length: 156, sway: 3.5, seconds: 5.1 },
    { angle: -32, length: 170, sway: 4.5, seconds: 4.8 },
    { angle: -8, length: 152, sway: 5.5, seconds: 5.6 },
    { angle: -200, length: 120, sway: 6, seconds: 4.3 },
  ],
}
const SMALL_PALM = {
  crown: { x: 336, y: 286 },
  foot: { x: 300, y: 406 },
  trunk: { baseWidth: 7, topWidth: 4, bend: 6 },
  crownSeconds: 7.5, // en anelse langsommere end den store, så de ikke følges ad
  fronds: [
    { angle: -170, length: 86, sway: 6, seconds: 3.9 },
    { angle: -140, length: 96, sway: 5, seconds: 4.7 },
    { angle: -110, length: 80, sway: 4, seconds: 4.2 },
    { angle: -75, length: 82, sway: 4, seconds: 5 },
    { angle: -42, length: 96, sway: 5, seconds: 4.5 },
    { angle: -12, length: 88, sway: 6, seconds: 5.2 },
  ],
}
const GROUND_PATH = 'M14 414Q120 392 214 396Q318 398 404 416Q300 408 210 409Q110 410 14 414Z'

const buildPalm = ({ crown, foot, trunk, crownSeconds, fronds }) => ({
  crown,
  crownOrigin: `${percent(crown.x)} ${percent(crown.y)}`,
  crownSeconds,
  trunk: buildTrunk(foot, crown, trunk),
  fronds: fronds.map((frond) => ({ ...frond, ...buildFrond(crown, frond) })),
})

const PALMS = [buildPalm(LARGE_PALM), buildPalm(SMALL_PALM)]

// Små, ikke-negative forskydninger pr. instans, så to palmer aldrig følges ad.
const SEED_CROWN_STEP = 2.1
const SEED_FROND_STEP = 1.3
const SEED_DURATION_STEP = 0.37
const FROND_DELAY_STEP = 0.73

const MAX_SEED = 20 // holder varigheder og forsinkelser i et fornuftigt interval

function Palm({ className = '', seed = 0 }) {
  const offset = Number.isFinite(seed) ? Math.min(Math.abs(seed), MAX_SEED) : 0
  return (
    <div aria-hidden="true" className={`palm ${className}`}>
      <svg viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} focusable="false" className="palm-base">
        <path d={GROUND_PATH} />
        {PALMS.map((palm, p) => (
          <path key={p} d={palm.trunk} />
        ))}
      </svg>
      {PALMS.map((palm, p) => (
        <div
          key={p}
          className="palm-crown"
          style={{
            '--origin': palm.crownOrigin,
            animationDuration: `${palm.crownSeconds}s`,
            animationDelay: `${round(-(offset * SEED_CROWN_STEP + p * 1.7))}s`,
          }}
        >
          {palm.fronds.map((frond, i) => {
            const seconds = frond.seconds + offset * SEED_DURATION_STEP
            return (
              <svg
                key={i}
                viewBox={frond.viewBox}
                focusable="false"
                className="palm-frond"
                style={{
                  ...frond.frame,
                  '--origin': frond.origin,
                  '--sway': `${frond.sway}deg`,
                  animationDuration: `${round(seconds)}s`,
                  animationDelay: `${round(-((i * FROND_DELAY_STEP + offset * SEED_FROND_STEP) % seconds))}s`,
                }}
              >
                <path d={frond.d} />
              </svg>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default Palm
