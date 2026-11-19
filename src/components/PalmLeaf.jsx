// Ét palmeblad som stregtegning (designets "Om Palmy"). Bladribben er en
// kvadratisk kurve; småbladene udgår parvis langs den, vinklet mod spidsen og
// kortest ved enderne. Geometrien regnes ud én gang ved indlæsning.
const P0 = { x: 4, y: 76 }
const C = { x: 54, y: 58 }
const P1 = { x: 116, y: 6 }
const COUNT = 15

const at = (t) => ({
  x: (1 - t) ** 2 * P0.x + 2 * (1 - t) * t * C.x + t * t * P1.x,
  y: (1 - t) ** 2 * P0.y + 2 * (1 - t) * t * C.y + t * t * P1.y,
})
const r = (n) => Math.round(n * 10) / 10

const leaflets = []
for (let i = 1; i <= COUNT; i++) {
  const t = 0.1 + (i / COUNT) * 0.85
  const p = at(t)
  const q = at(t + 0.01)
  const len = Math.hypot(q.x - p.x, q.y - p.y)
  const dir = { x: (q.x - p.x) / len, y: (q.y - p.y) / len }
  const size = 30 * Math.sin(Math.PI * Math.min(0.95, t + 0.05)) + 6
  for (const side of [1, -1]) {
    // Normal til ribben, drejet 35° fremad mod spidsen.
    const nx = -dir.y * side
    const ny = dir.x * side
    const ex = p.x + (nx * 0.8 + dir.x * 0.6) * size
    const ey = p.y + (ny * 0.8 + dir.y * 0.6) * size
    leaflets.push(`M${r(p.x)} ${r(p.y)}L${r(ex)} ${r(ey)}`)
  }
}
const D = `M${P0.x} ${P0.y}Q${C.x} ${C.y} ${P1.x} ${P1.y}${leaflets.join('')}`

function PalmLeaf({ className = '' }) {
  return (
    <svg viewBox="-24 -24 168 128" className={className} aria-hidden="true" focusable="false">
      <path d={D} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export default PalmLeaf
