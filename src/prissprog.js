// Prissprog: hvordan en pakkes fordel siges, ét sted. Valget (PRIS_SPROG) og
// teksterne står i content.js; her regnes tallene ud fra data/pakker.ts, som
// igen kontrolleres mod menukortet ved build. Ingen beløb skrives i hånden.
// De sprog, der ikke er valgt, følger ikke med i den byggede side.

import { PRIS_SPROG, pris as t, prisBilligere, prisPerPerson, prisSpar } from './content'
import { medFor, perPerson, spar, SPAR_MIN } from './data/pakker'

/** Mærke oven på fotoet. Kun det gamle sprog 'spar' har et. */
export function flisMaerke(p) {
  return PRIS_SPROG === 'spar' ? prisSpar.maerke(spar(p)) : null
}

/** Flisens linje: { tekst, fremhaev }. "Fremhaev" vises i grøn og fed. */
export function flisLinje(p) {
  const tekst = `${p.linje.hoved}. ${p.linje.med}`
  if (PRIS_SPROG === 'medFor') return { tekst, fremhaev: t.medFor(medFor(p)) }
  if (PRIS_SPROG === 'perPerson') {
    return { tekst, fremhaev: p.personer === 1 ? prisPerPerson.en : prisPerPerson.linje(perPerson(p)) }
  }
  return { tekst, fremhaev: '' }
}

/** Lille tekst under prisen på fliserne (kun sproget 'billigere'). */
export function flisNote(p) {
  return PRIS_SPROG === 'billigere' && spar(p) >= t.billigereMin ? t.billigereKort(spar(p)) : null
}

/** Sammenligningen lige over "I alt" i bestil-arket. Ved flere pakker ganges med antallet. */
export function arkSammenligning(p, antal = 1) {
  if (PRIS_SPROG === 'spar') return prisSpar.ark(p.pris * antal, spar(p) * antal, p.enkeltpris * antal)
  return t.billigere(spar(p) * antal, p.enkeltpris * antal)
}

/** Under pakkevæggen: hvad tallet på fliserne betyder. */
export function forklaring() {
  if (PRIS_SPROG === 'perPerson') return prisPerPerson.forklaring
  if (PRIS_SPROG === 'billigere') return prisBilligere.forklaring
  if (PRIS_SPROG === 'spar') return prisSpar.forklaring
  return t.forklaringMedFor
}

/** /menu og print: lille tekst under pakkens pris. */
export function menuNote(p) {
  return PRIS_SPROG === 'spar' ? prisSpar.maerke(spar(p)) : t.enkeltvis(p.enkeltpris)
}

/** Tilkøb som samling (Snackposen): forskellen til enkeltpriserne, ellers intet. */
export function tilkoebNote(enkeltpris, pakkepris) {
  const kr = enkeltpris - pakkepris
  if (kr < SPAR_MIN) return ''
  return PRIS_SPROG === 'spar' ? prisSpar.maerke(kr) : `${t.billigereKort(kr)}.`
}
