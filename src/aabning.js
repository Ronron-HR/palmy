// Næste åbningstid, regnet i dansk tid (Europe/Copenhagen) uanset hvor
// gæstens telefon står. Tiderne kommer KUN fra content.js (hours).
// Ren funktion uden sideeffekter, så den kan prøves med faste tidspunkter.

import { hours } from './content'

const UGEDAGE = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag']
const DAG_MS = 24 * 60 * 60 * 1000

const format = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Copenhagen',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** Dato og klokkeslæt i Danmark for et tidspunkt. */
export function danskTid(date) {
  const del = Object.fromEntries(format.formatToParts(date).map((p) => [p.type, p.value]))
  const dato = `${del.year}-${del.month}-${del.day}`
  // Ugedagen for den danske dato (regnet i UTC, så den ikke flytter sig).
  const ugedag = new Date(`${dato}T00:00:00Z`).getUTCDay()
  return { dato, ugedag, minutter: Number(del.hour) * 60 + Number(del.minute) }
}

const minutter = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
// '16:00' → "16" · '20:30' → "20.30"
const kl = (hhmm) => (hhmm.endsWith(':00') ? String(Number(hhmm.slice(0, 2))) : hhmm.replace(':', '.'))
const plusDage = (dato, n) => new Date(Date.parse(`${dato}T00:00:00Z`) + n * DAG_MS).toISOString().slice(0, 10)

const erAabenDag = (dato, ugedag) => hours.openDays.includes(ugedag) && !hours.closedDates.includes(dato)

/**
 * { aaben, tekst } for et tidspunkt:
 *   åben dag før kl. 16      → "Åbner i dag kl. 16."
 *   åben dag kl. 16 til 20.30 → "Åbent nu til kl. 20.30."
 *   ellers                    → "Åbner fredag kl. 16." (næste åbne dag)
 */
export function naesteAabning(date) {
  const { dato, ugedag, minutter: nu } = danskTid(date)
  if (erAabenDag(dato, ugedag)) {
    if (nu < minutter(hours.openTime)) return { aaben: false, tekst: `Åbner i dag kl. ${kl(hours.openTime)}.` }
    if (nu < minutter(hours.closeTime)) return { aaben: true, tekst: `Åbent nu til kl. ${kl(hours.closeTime)}.` }
  }
  // Højst to uger frem: nok til at springe en lukket weekend over.
  for (let i = 1; i <= 14; i++) {
    const naeste = plusDage(dato, i)
    const dag = (ugedag + i) % 7
    if (erAabenDag(naeste, dag)) {
      const hvornaar = i === 1 ? 'i morgen' : UGEDAGE[dag]
      return { aaben: false, tekst: `Åbner ${hvornaar} kl. ${kl(hours.openTime)}.` }
    }
  }
  return { aaben: false, tekst: hours.openFallback }
}

// Forberedelsestid før første mulige hentetid i dag (minutter). ANTAGET;
// ret, når ejerne har svaret.
export const FORBEREDELSE_MIN = 30
const TRIN_MIN = 15

// 1020 → "17.00"
const klokkeslaet = (min) => `${Math.floor(min / 60)}.${String(min % 60).padStart(2, '0')}`

/**
 * De næste åbne dage, gæsten kan hente på, med mulige klokkeslæt i kvarterer
 * fra åbning til lukketid. I dag tæller kun, hvis der er en tid mindst
 * FORBEREDELSE_MIN minutter frem. Lukkedage (hours.closedDates) springes over.
 * → [{ dato, label: "Fredag 18/12", tider: ["16.00", "16.15", …] }]
 */
export function afhentningsdage(date, antal = 2) {
  const { dato, ugedag, minutter: nu } = danskTid(date)
  const aaben = minutter(hours.openTime)
  const lukket = minutter(hours.closeTime)
  const dage = []
  for (let i = 0; i <= 14 && dage.length < antal; i++) {
    const d = plusDage(dato, i)
    const dag = (ugedag + i) % 7
    if (!erAabenDag(d, dag)) continue
    let fra = aaben
    if (i === 0) fra = Math.max(aaben, Math.ceil((nu + FORBEREDELSE_MIN) / TRIN_MIN) * TRIN_MIN)
    const tider = []
    for (let t = fra; t <= lukket; t += TRIN_MIN) tider.push(klokkeslaet(t))
    if (tider.length === 0) continue
    const [, m, dd] = d.split('-')
    const navn = UGEDAGE[dag]
    dage.push({ dato: d, label: `${navn[0].toUpperCase()}${navn.slice(1)} ${Number(dd)}/${Number(m)}`, tider })
  }
  return dage
}
