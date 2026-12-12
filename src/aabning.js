// Næste åbningstid, regnet i dansk tid (Europe/Copenhagen) uanset hvor
// gæstens telefon står. Tiderne kommer KUN fra content.js (hours).
// Ren funktion uden sideeffekter, så den kan prøves med faste tidspunkter.

import { hours } from './content'

const UGEDAGE = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag']
const DAG_MS = 24 * 60 * 60 * 1000
/** Hvor langt frem siden leder efter åbne dage (tre uger). */
export const HORISONT_DAGE = 21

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
const dagMaaned = (dato) => {
  const [, m, d] = dato.split('-')
  return `${Number(d)}/${Number(m)}`
}

/**
 * Næste åbne dag EFTER i dag (højst tre uger frem). Lukkedage (hours.closedDates)
 * springes over; `sprunget` er sandt, hvis en almindelig åbningsdag blev sprunget
 * over, så teksten må nævne datoen.
 * → { i, dato, ugedag, sprunget } eller null
 */
function naesteAabneDag(dato, ugedag) {
  let sprunget = false
  for (let i = 1; i <= HORISONT_DAGE; i++) {
    const d = plusDage(dato, i)
    const dag = (ugedag + i) % 7
    if (erAabenDag(d, dag)) return { i, dato: d, ugedag: dag, sprunget }
    if (hours.openDays.includes(dag)) sprunget = true
  }
  return null
}

/** "i morgen", "fredag" eller "fredag 1/1" (når en lukkedag er sprunget over). */
const hvornaar = (dag) => {
  if (dag.sprunget) return `${UGEDAGE[dag.ugedag]} ${dagMaaned(dag.dato)}`
  return dag.i === 1 ? 'i morgen' : UGEDAGE[dag.ugedag]
}

/**
 * { aaben, tekst } for et tidspunkt:
 *   åben dag før kl. 16      → "Åbner i dag kl. 16."
 *   åben dag kl. 16 til 20.30 → "Åbent nu til kl. 20.30."
 *   ellers                    → "Åbner fredag kl. 16." (næste åbne dag)
 *   lukkedag, der ellers var en åbningsdag → "Lukket i dag. Åbner ..."
 */
export function naesteAabning(date) {
  const { dato, ugedag, minutter: nu } = danskTid(date)
  if (erAabenDag(dato, ugedag)) {
    if (nu < minutter(hours.openTime)) return { aaben: false, tekst: `Åbner i dag kl.\u00a0${kl(hours.openTime)}.` }
    if (nu < minutter(hours.closeTime)) return { aaben: true, tekst: `Åbent nu til kl.\u00a0${kl(hours.closeTime)}.` }
  }
  const lukketIDag = hours.openDays.includes(ugedag) && hours.closedDates.includes(dato)
  const naeste = naesteAabneDag(dato, ugedag)
  if (!naeste) return { aaben: false, tekst: hours.openFallback }
  return {
    aaben: false,
    tekst: `${lukketIDag ? 'Lukket i dag. ' : ''}Åbner ${hvornaar(naeste)} kl.\u00a0${kl(hours.openTime)}.`,
  }
}

// ── Hentetider ───────────────────────────────────────────────

// Forberedelsestid før første mulige hentetid i dag (minutter). ANTAGET;
// ret, når ejerne har svaret.
export const FORBEREDELSE_MIN = 30
const TRIN_MIN = 15

// 1020 → "17.00"
const klokkeslaet = (min) => `${Math.floor(min / 60)}.${String(min % 60).padStart(2, '0')}`

/**
 * De næste åbne dage, gæsten kan hente på, med mulige klokkeslæt i kvarterer
 * fra åbning til sidste hentetid (hours.lastPickup, ANTAGET). I dag tæller kun,
 * hvis der er en tid mindst FORBEREDELSE_MIN minutter frem. Lukkedage
 * (hours.closedDates) springes over.
 * → [{ dato, label: "Fredag 18/12", tider: ["16.00", "16.15", …] }]
 */
export function afhentningsdage(date, antal = 2) {
  const { dato, ugedag, minutter: nu } = danskTid(date)
  const aaben = minutter(hours.openTime)
  const sidste = minutter(hours.lastPickup)
  const dage = []
  for (let i = 0; i <= HORISONT_DAGE && dage.length < antal; i++) {
    const d = plusDage(dato, i)
    const dag = (ugedag + i) % 7
    if (!erAabenDag(d, dag)) continue
    let fra = aaben
    if (i === 0) fra = Math.max(aaben, Math.ceil((nu + FORBEREDELSE_MIN) / TRIN_MIN) * TRIN_MIN)
    const tider = []
    for (let t = fra; t <= sidste; t += TRIN_MIN) tider.push(klokkeslaet(t))
    if (tider.length === 0) continue
    const navn = UGEDAGE[dag]
    dage.push({ dato: d, label: `${navn[0].toUpperCase()}${navn.slice(1)} ${dagMaaned(d)}`, tider })
  }
  return dage
}

/** Er der en hentetid tilbage i dag (dansk tid)? */
export const harHentetidIDag = (date) => afhentningsdage(date, 1)[0]?.dato === danskTid(date).dato

/** Datoen (dansk) for den første dag, gæsten kan hente på: bruges til ugens pakke. */
export const foersteHentedag = (date) => afhentningsdage(date, 1)[0]?.dato ?? danskTid(date).dato

/**
 * Bliver en sms læst NU? Kun åbne dage fra forudbestillingens start til lukketid
 * (hours.preorderStart til hours.closeTime), medmindre flaget `smsHeleUgen`
 * er sat (content.js `bestilling`). Ellers siger `hvornaar` hvornår: "i dag",
 * "i morgen" eller ugedag (og dato, hvis en lukkedag er sprunget over).
 * → { nu: true } eller { nu: false, hvornaar: "fredag" }
 */
export function smsLaesesNu(date, smsHeleUgen) {
  if (smsHeleUgen) return { nu: true }
  const { dato, ugedag, minutter: nuMin } = danskTid(date)
  if (erAabenDag(dato, ugedag)) {
    if (nuMin >= minutter(hours.preorderStart) && nuMin < minutter(hours.closeTime)) return { nu: true }
    if (nuMin < minutter(hours.preorderStart)) return { nu: false, hvornaar: 'i dag' }
  }
  const naeste = naesteAabneDag(dato, ugedag)
  return { nu: false, hvornaar: naeste ? hvornaar(naeste) : hours.daysLong }
}
