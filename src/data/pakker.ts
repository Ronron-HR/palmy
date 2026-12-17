// ÉNESTE KILDE TIL PAKKER: forside, /pakker, /menu og printkortet læser
// alle herfra. Ret KUN her.
//
// ⚠️ PRISERNE ER FORSLAG (vækstplanen 12.12.2026) og er IKKE godkendt af
// ejerne endnu. Ret `pris` herunder, når de har sagt ja. `enkeltpris` må ikke
// rettes i hånden: den skal svare til summen af menukortets priser, og
// buildet fejler, hvis den ikke gør (se assertPakker nederst).
//
// Numrene P1, P2 … er pakkernes egne numre, så de aldrig støder sammen med
// retterne nr. 1 til 21 på det trykte kort.

import { dishes, dishesByNumber } from './menu'

export type PakkeDel = {
  antal: number
  tekst: string // vises på siden, fx "2 valgfri hovedretter til 95 kr."
  stk: number // stykpris fra menukortet (DKK)
  valgfri?: boolean // gæsten vælger selv retten (en af hovedretterne til 95 kr.)
  // Hører til "retterne alene": det, gæsten alligevel ville købe. Resten er det,
  // pakken tager med. "Med for" = pakkepris minus basis (se medFor).
  basis?: boolean
}

export type PakkeGruppeId = 'en-og-to' | 'familie'

export type Pakke = {
  nr: string // "P1"
  navn: string
  til: string // hvem pakken er til, fx "Til to"
  gruppe: PakkeGruppeId
  indhold: PakkeDel[]
  enkeltpris: number // summen af menukortets priser
  pris: number // FORSLAG til pakkepris
  // Det, gæsten selv skal vælge og skrive i sms'en (ellers udeladt).
  valg?: string
  // Foto: nøgle i media.js. Ingen pakke er fotograferet samlet endnu, så
  // billedet viser én ret, der indgår i pakken. `fotoTekst` siger hvilken.
  foto: string
  fotoTekst: string
  // Antal personer pakken er til (pris pr. person, alternativ prissprog).
  personer: number
  // Flisens linje: `hoved` er retterne alene (basis), `med` er det, pakken tager
  // med for `medFor` kr. Tallet regnes i koden (medFor); teksten skrives her.
  linje: { hoved: string; med: string }
  // object-position for fotoet i flisen (beskæring pr. pakke).
  fotoPos: string
  // Tæt beskæring (skala fra tokens.css --crop-solo-scale).
  fotoZoom?: boolean
  // Billedet er stemning fra køkkenet og viser ikke pakkens retter (flisen mærkes).
  fotoKoekken?: boolean
  // Pakken indeholder en ret, menukortet markerer som stærk.
  staerk?: boolean
}

// Tilkøb, der sættes på samme sms (forsiden og bestil-arket). Samme
// priskontrol som pakkerne, når `indhold` er angivet.
export type Tilkoeb = {
  id: string
  navn: string
  tekst: string // forklaring på forsiden
  indhold?: PakkeDel[]
  enkeltpris?: number // kun hvis `indhold` er angivet
  pris: number // FORSLAG (Snackposen) eller menukortets pris
  kunMedHovedret?: boolean
}

// ── Priser slås op i menukortet (aldrig skrevet i hånden) ─────

function retPris(nr: string, variant?: string): number {
  const dish = dishesByNumber.get(nr)
  if (!dish) throw new Error(`pakker.ts: nr. ${nr} findes ikke på menukortet.`)
  if (variant == null) {
    if (dish.price == null) throw new Error(`pakker.ts: nr. ${nr} har ingen fast pris. Angiv variant.`)
    return dish.price
  }
  const match = (dish.variants ?? []).find((v) => v.label === variant)
  if (!match) throw new Error(`pakker.ts: nr. ${nr} har ingen variant "${variant}".`)
  return match.price
}

function varePris(navn: string, variant?: string): number {
  const dish = dishes.find((d) => d.number == null && d.name === navn)
  if (!dish) throw new Error(`pakker.ts: "${navn}" findes ikke på menukortet.`)
  if (variant == null) {
    if (dish.price == null) throw new Error(`pakker.ts: "${navn}" har ingen fast pris. Angiv variant.`)
    return dish.price
  }
  const match = (dish.variants ?? []).find((v) => v.label === variant)
  if (!match) throw new Error(`pakker.ts: "${navn}" har ingen variant "${variant}".`)
  return match.price
}

// "Valgfri hovedret til 95 kr.": prisen skal findes blandt hovedretterne.
export const HOVEDRET = 95
const hovedretterTil95 = dishes.filter(
  (d) => d.section === 'hovedretter' && (d.price === HOVEDRET || (d.variants ?? []).some((v) => v.price === HOVEDRET)),
)
if (hovedretterTil95.length === 0) {
  throw new Error(`pakker.ts: ingen hovedret koster ${HOVEDRET} kr. længere. Ret pakkerne.`)
}
const SMAA_RULLER = retPris('2')
const SODAVAND = varePris('Sodavand')
const REJECHIPS = varePris('Rejechips', 'pose')
const EKSTRA_RIS = varePris('Ekstra ris')

// ── Pakkerne ─────────────────────────────────────────────────
// Navn, indhold, enkeltpris og forslagspris er taget fra vækstplanen
// (tiltag nr. 1, 4, 9, 2, 3 og 10). Rækkefølgen her er visningsrækkefølgen.

export const pakker: Pakke[] = [
  {
    nr: 'P1',
    navn: 'Palmy for to',
    til: 'Til to',
    gruppe: 'en-og-to',
    indhold: [
      { antal: 1, tekst: 'Nr. 2 fem små forårsruller', stk: SMAA_RULLER },
      { antal: 2, tekst: '2 valgfri hovedretter til 95 kr.', stk: HOVEDRET, valgfri: true, basis: true },
      { antal: 2, tekst: '2 sodavand', stk: SODAVAND },
    ],
    enkeltpris: 275,
    pris: 249,
    valg: 'Hovedretter nr.',
    foto: 'nudler',
    fotoTekst: 'Nr. 3, stegte nudler med kylling. En af de hovedretter, du kan vælge i pakken.',
    personer: 2,
    linje: { hoved: '2 hovedretter', med: 'Forårsruller og 2 sodavand' },
    fotoPos: '50% 45%',
  },
  {
    nr: 'P2',
    navn: 'Solo-menu',
    til: 'Til én',
    gruppe: 'en-og-to',
    indhold: [
      { antal: 1, tekst: '1 valgfri hovedret til 95 kr.', stk: HOVEDRET, valgfri: true, basis: true },
      { antal: 1, tekst: 'Nr. 2 fem små forårsruller', stk: SMAA_RULLER },
      { antal: 1, tekst: '1 sodavand', stk: SODAVAND },
    ],
    enkeltpris: 160,
    pris: 145,
    valg: 'Hovedret nr.',
    foto: 'nudler',
    fotoTekst: 'Nr. 3, stegte nudler med kylling, tæt på. En af de hovedretter, du kan vælge i pakken.',
    personer: 1,
    linje: { hoved: '1 hovedret', med: 'Forårsruller og sodavand' },
    fotoPos: '30% 30%',
    fotoZoom: true,
  },
  {
    nr: 'P3',
    navn: 'Familiepakken',
    til: '2 voksne og 2 børn',
    gruppe: 'familie',
    indhold: [
      { antal: 2, tekst: '2 valgfri hovedretter til 95 kr.', stk: HOVEDRET, valgfri: true, basis: true },
      { antal: 1, tekst: 'Nr. 16 Crispy Burger', stk: retPris('16'), basis: true },
      { antal: 1, tekst: 'Nr. 17 Chicken Nuggets', stk: retPris('17'), basis: true },
      { antal: 1, tekst: 'Nr. 2 fem små forårsruller', stk: SMAA_RULLER },
    ],
    enkeltpris: 383,
    pris: 349,
    valg: 'Hovedretter nr.',
    foto: 'foraarsruller',
    fotoTekst: 'Nr. 2, fem små forårsruller. De er med i pakken.',
    personer: 4,
    linje: { hoved: '2 hovedretter, burger og nuggets', med: 'Forårsruller' },
    fotoPos: '50% 50%',
  },
  {
    nr: 'P4',
    navn: 'Bún-aften for to',
    til: 'Til to',
    gruppe: 'en-og-to',
    indhold: [
      { antal: 2, tekst: '2 x nr. 12 Vietnamesisk Bún Special', stk: retPris('12'), basis: true },
      { antal: 1, tekst: 'Nr. 2 fem små forårsruller', stk: SMAA_RULLER },
      { antal: 1, tekst: '1 pose rejechips', stk: REJECHIPS },
    ],
    enkeltpris: 280,
    pris: 255,
    foto: 'foraarsruller',
    fotoTekst: 'Nr. 2, fem små forårsruller. De er med i pakken.',
    personer: 2,
    linje: { hoved: '2 x Bún Special', med: 'Forårsruller og rejechips' },
    fotoPos: '50% 50%',
  },
  {
    nr: 'P5',
    navn: 'Ande-menu for to',
    til: 'Til to',
    gruppe: 'en-og-to',
    indhold: [
      { antal: 2, tekst: '2 x nr. 6 stegt and', stk: retPris('6'), basis: true },
      { antal: 1, tekst: 'Nr. 1 luksus forårsruller, 3 stk.', stk: retPris('1', '3 stk.') },
    ],
    enkeltpris: 350,
    pris: 319,
    valg: 'Ris eller nudler til anden',
    foto: 'and',
    fotoTekst: 'Nr. 6, stegt and med ris og kinesisk sød sauce. Pakken har to af dem.',
    personer: 2,
    linje: { hoved: '2 x stegt and', med: '3 luksus forårsruller' },
    fotoPos: '55% 45%',
  },
  {
    nr: 'P6',
    navn: 'Familiepakken stor',
    til: '4 voksne',
    gruppe: 'familie',
    indhold: [
      { antal: 4, tekst: '4 valgfri hovedretter til 95 kr.', stk: HOVEDRET, valgfri: true, basis: true },
      { antal: 2, tekst: '2 x nr. 2 fem små forårsruller', stk: SMAA_RULLER },
      { antal: 1, tekst: '1 pose rejechips', stk: REJECHIPS },
    ],
    enkeltpris: 485,
    pris: 439,
    valg: 'Hovedretter nr.',
    foto: 'nudler',
    fotoTekst: 'Nr. 3, stegte nudler med kylling. En af de hovedretter, du kan vælge i pakken.',
    personer: 4,
    linje: { hoved: '4 hovedretter', med: '10 forårsruller og rejechips' },
    fotoPos: '50% 45%',
  },
  {
    nr: 'P7',
    navn: 'Karry-duo',
    til: 'Til to, der deler',
    gruppe: 'en-og-to',
    indhold: [
      { antal: 1, tekst: 'Nr. 11 rød karry med kylling', stk: retPris('11', 'Kylling'), basis: true },
      { antal: 1, tekst: 'Nr. 21 grøn karry med kylling', stk: retPris('21', 'Kylling'), basis: true },
      { antal: 1, tekst: '1 ekstra ris', stk: EKSTRA_RIS },
      { antal: 1, tekst: '1 pose rejechips', stk: REJECHIPS },
    ],
    enkeltpris: 225,
    pris: 205,
    // Ingen foto af selve retterne endnu: billedet er fra køkkenet og siger det.
    foto: 'koekkenWok',
    fotoKoekken: true,
    fotoTekst: 'Fra køkkenet: en wok med grøntsager og kødstykker i orange sovs over gasblus. Billedet viser ikke selve pakkens retter.',
    personer: 2,
    linje: { hoved: 'Rød og grøn karry', med: 'Ekstra ris og rejechips' },
    fotoPos: '40% 35%',
  },
  {
    nr: 'P8',
    navn: 'Stærk aften',
    til: 'Til to',
    gruppe: 'en-og-to',
    indhold: [
      { antal: 1, tekst: 'Nr. 8 Tom Yum Goong', stk: retPris('8'), basis: true },
      { antal: 1, tekst: 'Nr. 10 rød karry med oksekød eller kylling', stk: retPris('10'), basis: true },
      { antal: 1, tekst: 'Nr. 2 fem små forårsruller', stk: SMAA_RULLER },
    ],
    enkeltpris: 235,
    pris: 215,
    valg: 'Nr. 10 med oksekød eller kylling',
    // Ingen foto af selve retterne endnu: billedet er fra køkkenet og siger det.
    foto: 'koekkenKarry',
    fotoKoekken: true,
    fotoTekst: 'Fra køkkenet: en pande med lys, flødeagtig sovs, svampe og forårsløg over gasblus. Billedet viser ikke selve pakkens retter.',
    personer: 2,
    linje: { hoved: 'Tom Yum Goong og rød karry', med: 'Forårsruller' },
    fotoPos: '50% 40%',
    staerk: true,
  },
]

// ── Tilkøb ───────────────────────────────────────────────────
export const tilkoeb: Tilkoeb[] = [
  {
    id: 'snackposen',
    navn: 'Snackposen',
    tekst: '5 små forårsruller, rejechips, ekstra sur-sød sauce.',
    indhold: [
      { antal: 1, tekst: 'Nr. 2 fem små forårsruller', stk: SMAA_RULLER },
      { antal: 1, tekst: '1 pose rejechips', stk: REJECHIPS },
      { antal: 1, tekst: '1 ekstra sur-sød sauce', stk: varePris('Ekstra sur-sød sauce') },
    ],
    enkeltpris: 70,
    pris: 60,
    kunMedHovedret: true,
  },
  { id: 'luksus', navn: 'Luksus forårsruller, 3 stk.', tekst: 'Nr. 1. Hjemmelavede.', pris: retPris('1', '3 stk.') },
  { id: 'rejechips', navn: 'Rejechips', tekst: 'En pose.', pris: REJECHIPS },
]

export const pakkeGrupper: { id: PakkeGruppeId; titel: string }[] = [
  { id: 'en-og-to', titel: 'Til én og to' },
  { id: 'familie', titel: 'Til familien' },
]

// De seks pakker, forsidens pakkevæg viser, i fast rækkefølge. Ugens pakke får
// kun et mærke (ellers ville fliserne bytte plads, når siden er hentet).
const FORSIDE = ['P1', 'P3', 'P5', 'P7', 'P8', 'P2']

// /pakker: rækkefølgen inden for hver gruppe. Valgt, så to fliser ved siden af
// hinanden (to eller tre i bredden) eller oven på hinanden aldrig har samme foto
// (assertPakker kontrollerer det).
const SIDE_RAEKKEFOELGE = ['P1', 'P5', 'P4', 'P7', 'P8', 'P2', 'P3', 'P6']

/** Forskellen til menukortets enkeltpriser i hele kroner: enkeltpris minus pakkepris. Regnes altid, skrives aldrig. */
export const spar = (p: { enkeltpris: number; pris: number }): number => p.enkeltpris - p.pris
/** Under dette beløb vises ingen sammenligning på tilkøb (det virker smålige). */
export const SPAR_MIN = 10

/** Antal retter gæsten selv vælger pr. pakke. */
export const valgfrieRetter = (p: Pakke): number => p.indhold.filter((d) => d.valgfri).reduce((s, d) => s + d.antal, 0)

const sumDele = (dele: PakkeDel[]): number => dele.reduce((s, del) => s + del.antal * del.stk, 0)

/** Menukortets pris for "retterne alene": det, gæsten alligevel ville købe. */
export const basisPris = (p: Pakke): number => sumDele(p.indhold.filter((d) => d.basis))
/** Menukortets pris for det, pakken tager med ud over retterne alene. */
export const medPris = (p: Pakke): number => sumDele(p.indhold.filter((d) => !d.basis))
/** "Med for": pakkepris minus retterne alene. Regnes altid, skrives aldrig. */
export const medFor = (p: Pakke): number => p.pris - basisPris(p)
/** Pris pr. person, rundet til hele kroner. */
export const perPerson = (p: Pakke): number => Math.round(p.pris / p.personer)

// ── Ugens pakke ──────────────────────────────────────────────
// Én linje pr. uge: `fra` er ugens mandag (dato i Danmark), `pakke` er
// nummeret. Siden skifter selv natten til mandag. Når listen er brugt op,
// begynder den forfra, så ingen skal røre den hver uge.
// Rækkefølgen er et FORSLAG, ligesom priserne.
export const ugensPakker: { fra: string; pakke: string }[] = [
  { fra: '2026-12-07', pakke: 'P1' },
  { fra: '2026-12-14', pakke: 'P3' },
  { fra: '2026-12-21', pakke: 'P1' },
  { fra: '2026-12-28', pakke: 'P2' },
  { fra: '2027-01-04', pakke: 'P3' },
  { fra: '2027-01-11', pakke: 'P7' },
  { fra: '2027-01-18', pakke: 'P1' },
  { fra: '2027-01-25', pakke: 'P8' },
  { fra: '2027-02-01', pakke: 'P3' },
  { fra: '2027-02-08', pakke: 'P5' },
]

// ── Integritet (fejler build/dev med det samme) ──────────────

const DAG_MS = 24 * 60 * 60 * 1000
const dagNr = (iso: string): number => {
  const [y, m, d] = iso.split('-').map(Number)
  return Math.round(Date.UTC(y, m - 1, d) / DAG_MS)
}

function assertPakker(): void {
  const numre = new Set<string>()
  for (const p of pakker) {
    if (numre.has(p.nr)) throw new Error(`pakker.ts: nummer ${p.nr} bruges to gange.`)
    numre.add(p.nr)
    const sum = p.indhold.reduce((s, del) => s + del.antal * del.stk, 0)
    if (sum !== p.enkeltpris) {
      throw new Error(
        `pakker.ts: ${p.nr} ${p.navn}: enkeltpris står til ${p.enkeltpris} kr., men menukortets priser giver ${sum} kr.`,
      )
    }
    if (p.pris >= p.enkeltpris) {
      throw new Error(`pakker.ts: ${p.nr} ${p.navn}: pakkeprisen (${p.pris}) skal være lavere end enkeltprisen (${p.enkeltpris}).`)
    }
    // "Med for X kr." skal være sandt: positivt, og aldrig dyrere end at købe det samme enkeltvis.
    const basis = p.indhold.filter((d) => d.basis)
    if (basis.length === 0 || basis.length === p.indhold.length) {
      throw new Error(`pakker.ts: ${p.nr} ${p.navn}: markér præcis de dele, der er "retterne alene" (basis), og lad resten stå.`)
    }
    if (medFor(p) <= 0) {
      throw new Error(`pakker.ts: ${p.nr} ${p.navn}: "med for" (${medFor(p)} kr.) skal være over 0. Prisen er for lav i forhold til retterne alene.`)
    }
    if (medFor(p) >= medPris(p)) {
      throw new Error(`pakker.ts: ${p.nr} ${p.navn}: "med for" (${medFor(p)} kr.) skal være billigere end menukortets pris for resten (${medPris(p)} kr.).`)
    }
    const valgfrie = valgfrieRetter(p)
    if (valgfrie > 0 && !p.linje.hoved.startsWith(String(valgfrie))) {
      throw new Error(`pakker.ts: ${p.nr} ${p.navn}: linjens hovedtekst "${p.linje.hoved}" skal begynde med antallet af valgfrie retter (${valgfrie}).`)
    }
    if (!Number.isInteger(p.personer) || p.personer < 1) throw new Error(`pakker.ts: ${p.nr}: personer skal være et helt tal over 0.`)
  }
  for (const t of tilkoeb) {
    if (!t.indhold) continue
    const sum = t.indhold.reduce((s, del) => s + del.antal * del.stk, 0)
    if (sum !== t.enkeltpris) {
      throw new Error(`pakker.ts: ${t.navn}: enkeltpris står til ${t.enkeltpris} kr., men menukortets priser giver ${sum} kr.`)
    }
    if (t.pris >= sum) throw new Error(`pakker.ts: ${t.navn}: prisen (${t.pris}) skal være lavere end enkeltprisen (${sum}).`)
  }
  for (const nr of FORSIDE) {
    if (!numre.has(nr)) throw new Error(`pakker.ts: forsidens pakke ${nr} findes ikke.`)
  }
  // Ingen to fliser ved siden af eller oven på hinanden med samme foto.
  const foto = (nr: string): string => pakker.find((x) => x.nr === nr)?.foto ?? ''
  const tjekNaboer = (liste: string[], kolonner: number, hvor: string): void => {
    liste.forEach((nr, i) => {
      const hoejre = i % kolonner < kolonner - 1 ? liste[i + 1] : undefined
      const under = liste[i + kolonner]
      for (const nabo of [hoejre, under]) {
        if (nabo && foto(nabo) === foto(nr)) {
          throw new Error(`pakker.ts: ${hvor}: ${nr} og ${nabo} står ved siden af hinanden med samme foto (${foto(nr)}).`)
        }
      }
    })
  }
  for (const kolonner of [2, 3]) {
    tjekNaboer(FORSIDE, kolonner, `forsiden (${kolonner} kolonner)`)
    for (const g of ['en-og-to', 'familie']) {
      const liste = SIDE_RAEKKEFOELGE.filter((nr) => pakker.find((x) => x.nr === nr)?.gruppe === g)
      tjekNaboer(liste, kolonner, `/pakker ${g} (${kolonner} kolonner)`)
    }
  }
  if (SIDE_RAEKKEFOELGE.length !== pakker.length || SIDE_RAEKKEFOELGE.some((nr) => !numre.has(nr))) {
    throw new Error('pakker.ts: SIDE_RAEKKEFOELGE skal indeholde hver pakke præcis én gang.')
  }
  ugensPakker.forEach((uge, i) => {
    if (!numre.has(uge.pakke)) throw new Error(`pakker.ts: ugens pakke ${uge.pakke} (${uge.fra}) findes ikke.`)
    if (!FORSIDE.includes(uge.pakke)) {
      throw new Error(`pakker.ts: ugens pakke ${uge.pakke} (${uge.fra}) står ikke på forsidens pakkevæg og kan ikke mærkes der.`)
    }
    // 1970-01-01 var en torsdag: dagNr % 7 === 4 er en mandag.
    if (dagNr(uge.fra) % 7 !== 4) throw new Error(`pakker.ts: ${uge.fra} er ikke en mandag.`)
    if (i > 0 && dagNr(uge.fra) - dagNr(ugensPakker[i - 1].fra) !== 7) {
      throw new Error(`pakker.ts: ugens pakker skal stå uge for uge uden huller (${uge.fra}).`)
    }
  })
  if (ugensPakker.length === 0) throw new Error('pakker.ts: ugensPakker er tom.')
}

assertPakker()

// ── Afledte opslag ───────────────────────────────────────────

const pakkeMedNr = (nr: string): Pakke => {
  const p = pakker.find((x) => x.nr === nr)
  if (!p) throw new Error(`pakker.ts: pakke ${nr} findes ikke.`)
  return p
}

/** Pakkevæggens fliser i fast rækkefølge. */
export const forsideVaeg: Pakke[] = FORSIDE.map(pakkeMedNr)

/** Hovedretterne gæsten må vælge i pakkerne: dem til 95 kr. på menukortet. */
export const erHovedretTil95 = (nr: string): boolean => hovedretterTil95.some((d) => d.number === nr)


export function pakkerIGruppe(id: PakkeGruppeId): Pakke[] {
  return SIDE_RAEKKEFOELGE.map(pakkeMedNr).filter((p) => p.gruppe === id)
}

/** Laveste pakkepris ("fra 145 kr."): regnes, skrives aldrig. */
export const laveste = (): number => Math.min(...pakker.map((p) => p.pris))

/** Vist før siden kender dagens dato (prerenderet HTML): listens første. */
export const standardPakke: Pakke = pakkeMedNr(ugensPakker[0].pakke)

/** Ugens pakke for en dato i Danmark ("2026-12-18"). */
export function ugensPakke(isoDato: string): Pakke {
  const uger = Math.floor((dagNr(isoDato) - dagNr(ugensPakker[0].fra)) / 7)
  if (uger < 0) return standardPakke
  return pakkeMedNr(ugensPakker[uger % ugensPakker.length].pakke)
}

/** "Nr. 2 fem små forårsruller + 2 valgfri hovedretter til 95 kr. + 2 sodavand" */
export const indholdTekst = (p: Pakke): string => p.indhold.map((del) => del.tekst).join(' + ')
