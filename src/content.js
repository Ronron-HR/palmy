// ÉNESTE KILDE TIL FAKTA — telefon, adresse, tider, priser, tekster.
// Ret KUN her. Komponenter må aldrig hardcode disse værdier.
// Billeder og videoer bor i ./media.js.

import { HOVEDRET, laveste } from './data/pakker'

const street = 'Hjortshøj Stationsvej 6'
const postalCode = '8530'
const city = 'Hjortshøj'

export const business = {
  name: 'Palmy Spisested',
  // Kort, naturlig beskrivelse brugt i metadata og schema — ikke i UI-tekst.
  kind: 'vietnamesisk restaurant og takeaway',
  phone: '+45 81 75 42 99',
  phoneDisplay: '81 75 42 99',
  // tel:-links skal være uden mellemrum for at virke på alle enheder.
  phoneHref: '+4581754299',
  street,
  postalCode,
  city,
  address: `${street}, ${postalCode} ${city}`,
  googleMapsUrl: 'https://maps.google.com/?q=Hjortsh%C3%B8j+Stationsvej+6,+8530+Hjortsh%C3%B8j',
}

// ── Tider ét sted ────────────────────────────────────────────
// De tre tidspunkter findes KUN her (HH:MM). Alle visningstekster og
// openingHoursSpecification (seo.js) afledes af dem, så tiderne aldrig kommer i
// utakt. Sitet viser ingen åben/lukket-status (handoff v3).
const preorderStart = '15:00' // telefonen åbner for forudbestilling
const openTime = '16:00' // første afhentning
const closeTime = '20:30' // lukketid
const lateFrom = '20:00' // fra da er det tæt på lukketid, og siden siger: ring og hør (ANTAGET, ikke bekræftet af ejerne)
const dk = (t) => t.replace(':', '.') // '16:00' → '16.00' (dansk visning)

export const hours = {
  days: 'Fredag & lørdag',
  daysShort: 'Fre & lør',
  daysLong: 'fredag og lørdag',
  // openDays: 0=søndag … 5=fredag, 6=lørdag.
  openDays: [5, 6],
  // Datoer, hvor der er lukket, selv om det er fredag eller lørdag
  // ("2026-12-25"). Forsidens "Åbner fredag kl. 16" springer dem over.
  // Jul 2026 (Ron 15/12, Telegram 2533): lukket fre 25. og lør 26. december,
  // åbent igen fre 1. og lør 2. januar. Statuslinjen, ugens pakke, hentedagene
  // i bestil-arket og "i morgen"-teksterne følger selv.
  closedDates: ['2026-12-25', '2026-12-26'],
  // Kort besked på forsiden til og med sidste lukkedag (vises kun i browseren).
  ferie: { tekst: 'Juleferie: lukket 25. og 26. december. Åbent igen 1. og 2. januar.', til: '2026-12-26' },
  // Vises før siden kender dagens dato (prerenderet HTML uden JavaScript).
  openFallback: `Åbent fredag og lørdag fra kl.\u00a0${Number(openTime.slice(0, 2))}.`,
  preorderStart, // '15:00'
  openTime, // '16:00'
  closeTime, // '20:30'
  lateFrom, // '20:00' (ANTAGET)
  time: `${dk(openTime)}\u00a0til\u00a0${dk(closeTime)}`,
  schedule: [
    { day: 'Fredag', time: `${dk(openTime)}\u00a0til\u00a0${dk(closeTime)}` },
    { day: 'Lørdag', time: `${dk(openTime)}\u00a0til\u00a0${dk(closeTime)}` },
  ],
  note: 'Vi har kun åbent fredag og lørdag, så kig forbi, mens vi har åbent.',
  // Hvad note'en reelt fortæller: de øvrige dage er der lukket (jf. FAQ).
  closedNote: 'Resten af ugen har vi lukket.',
  // Ordlyd uden tankestreg (ombygning 2): "Fredag og lørdag 16.00 til 20.30".
  line: `Fredag og lørdag ${dk(openTime)}\u00a0til\u00a0${dk(closeTime)}`,
  // Skiltets og bjælkernes undertekst (TEKST.md).
  preorderShort: `Forudbestil fra kl. ${dk(preorderStart)} fredag og lørdag`,
  // Find os' to guldblokke. Almindelige mellemrum, så linjerne brydes som i
  // prototypen.
  preorderLine: `Ring og forudbestil allerede fra kl. ${dk(preorderStart)}.`,
}

// Sociale profiler (oplyst af ejeren, nov. 2026).
export const social = {
  facebook: 'https://www.facebook.com/profile.php?id=61593688294152',
  instagram: 'https://www.instagram.com/palmyspisested/',
}

// Google-anmeldelser. Teksterne er kopieret ordret fra Palmys Google-profil
// 8. nov. 2026 (4 anmeldelser, 5,0 i gennemsnit, alle 5 stjerner). Opdater her,
// når der kommer nye. Anmeldelser uden tekst viser kun deres delkarakterer.
export const google = {
  rating: '5,0',
  count: 4,
  // Palmys anmeldelsesside på Google Maps - her kan gæster ogsaa skrive en ny.
  // Hvornår tal og tekster sidst er tjekket hos Google (vises ved scoren).
  checked: '8. november 2026',
  url: 'https://www.google.com/maps/place/Palmy+Spisested/@56.2449015,10.2683485,501m/data=!3m1!1e3!4m8!3m7!1s0x464c3d5feadc1379:0xb7763ebbb79775e6!8m2!3d56.2449015!4d10.2683485!9m1!1b1!16s%2Fg%2F11zf898ly_',
  heading: 'Det siger gæsterne',
  reviews: [
    {
      name: 'Villy Pirok',
      text: 'Fremragende mad denne lørdag, hvor vi ikke gad lave mad. Tænkte på det sædvanlige grillmad, men kom i tanke om det nye sted i Hjortshøj - Palmy, det måtte vi prøve og sikke en overraskelse - fremragende, veltillavet og velsmagende. Bedste anbefalinger herfra :-)',
      reply: 'Tusind tak, Håber du kommer igen!',
    },
    {
      name: 'Phong Nguyen',
      text: 'God kvalitet til prisen. Kan anbefales. nr. 12',
    },
    { name: 'Gustav Lynbech', food: 5, service: 5 },
    { name: 'Torben Fredberg', food: 5, service: 5 },
  ],
}

export const frame = {
  website: 'palmyspisested.com',
  tagline: 'Vietnamesisk mad med kærlighed',
}

// Hovednavigation (TEKST.md). Mobilmenuen viser alle seks; desktop-linjen
// viser ikke "Forside" (prototypen: ordmærket/logoet er vejen hjem).
// Dec. 2026: Pakker er ny; Billeder og Anmeldelser står i bundbjælken.
export const nav = [
  { label: 'Forside', href: '/', desktop: false },
  { label: 'Pakker', href: '/pakker', main: true },
  { label: 'Menu', href: '/menu', main: true },
  { label: 'Om Palmy', href: '/historien', main: true },
  { label: 'Find os', href: '/find-os', main: true },
  // Kun i mobilmenuen (headeren på computer har plads til fire links).
  { label: 'Anmeldelser', href: '/anmeldelser', desktop: false },
  { label: 'Billeder', href: '/billeder', desktop: false },
]

// ── Sms-bestilling ───────────────────────────────────────────
// Knappen åbner gæstens egen sms-app med nummeret og en skabelon, der beder
// om det, køkkenet skal bruge: navn, bestilling og hentedag. Der vælges ingen
// hentetid: Palmy svarer med, hvor lang tid der går, og gæsten svarer ja eller
// nej (Ron 12.12.2026, Telegram 2472). Intet sendes eller gemmes af hjemmesiden.
// `smsHeleUgen`: læser ejerne sms'er før kl. 15 på åbningsdagen? Ja (Ron
// 12.12.2026, "de kan godt læse før"). Sat til false lover siden kun
// forudbestilling fra kl. 15 samme dag.
//
// `smsModtages`: kan 81 75 42 99 modtage sms? Ja (Ron 12.12.2026, "det kan den
// godt"). Sat til false falder alt tilbage til "Ring og bestil", og bestil-arket
// bliver en huskeseddel til opkaldet (ingen tekst om sms, alle knapper er tel:).
// SLÅET FRA af Ron 12.12.2026 (Telegram 2478: "drop sms tingen bare ring"): gæsten
// skal også vælge ris eller nudler, så bestilling sker kun over telefonen.
//
// `bestilAktiv`: Bestil-knapperne på pakkerne og bestil-arket (huskesedlen).
// SLÅET FRA af Ron 18.12.2026 (Telegram 2745: "fjern bestil fra palmy"):
// telefonen er bestillingsvejen. Pakkefliserne er kun information, arket findes
// ikke på siden, og teksterne siger, at man ringer. Alle Ring-knapper står.
// Sæt til true for at få Bestil-knapperne og arket tilbage.
export const bestilling = {
  smsHeleUgen: true,
  smsModtages: false,
  bestilAktiv: false,
}

// "sms eller telefon" / "telefon" til tekster, der nævner bestillingsvejen.
const via = bestilling.smsModtages ? 'sms eller telefon' : 'telefon'

// "3", "3 og 10", "3, 5 og 10".
const opremsning = (liste) =>
  liste.length <= 1 ? (liste[0] ?? '') : `${liste.slice(0, -1).join(', ')} og ${liste[liste.length - 1]}`

// Felterne står altid i denne rækkefølge: Navn, Bestilling, (valg), Ønsker,
// Ekstra, Hentes. "Ønsker" og "Ekstra" kommer kun med, hvis gæsten har fyldt dem ud.
const smsLinjer = (bestillingLinjer, { navn = '', oensker = '', ekstra = [], hentes = '' } = {}) =>
  [
    'Hej Palmy.',
    `Navn: ${navn}`,
    ...bestillingLinjer,
    ...(oensker ? [`Ønsker: ${oensker}`] : []),
    ...(ekstra.length > 0 ? [`Ekstra: ${ekstra.join(', ')}`] : []),
    `Hentes: ${hentes}`,
  ].join('\n')

const pakkeLinjer = (pakke, antal = 1, valg = '') => [
  `Bestilling: Pakke ${pakke.nr} ${pakke.navn} x ${antal}`,
  ...(pakke.valg ? [`${pakke.valg}: ${valg}`] : []),
]

const sm = bestilling.smsModtages

export const sms = {
  cta: sm ? 'Sms din bestilling' : 'Ring og bestil',
  ctaShort: sm ? 'Sms bestilling' : 'Ring og bestil',
  rowCta: (nr) => (sm ? `Sms pakke ${nr}` : `Bestil pakke ${nr}`),
  // Uden pakke: gæsten skriver selv retternes numre.
  body: smsLinjer(['Bestilling (nr. og antal): ']),
  // Med pakke: "Bestilling: Pakke P1 Palmy for to x 1" og det, gæsten selv
  // skal vælge i pakken (fx "Hovedretter nr.: "). Virker uden JavaScript.
  pakkeBody: (pakke) => smsLinjer(pakkeLinjer(pakke)),
  // Bestil-arket: samme skabelon, udfyldt. `pakke` kan være null (fri tekst i `fri`).
  arkBody: ({ pakke, antal, valg, fri, navn, oensker, ekstra, hentes }) =>
    smsLinjer(pakke ? pakkeLinjer(pakke, antal, valg) : [`Bestilling (nr. og antal): ${fri}`], { navn, oensker, ekstra, hentes }),
  opremsning,
  // Uden JavaScript (prerenderet side): "sms:NUMMER?&body=", den form der
  // rapporteres at virke begge steder. Med JavaScript vælger sms.js formatet
  // pr. platform (iPhone "&body=", Android "?body="). Teksten URL-kodes, så æ, ø,
  // å og linjeskift kommer rigtigt frem.
  href: (body) => `sms:${business.phoneHref}?&body=${encodeURIComponent(body)}`,
  // Uden sms: alle knapper er opkald.
  telHref: `tel:${business.phoneHref}`,
}

// Faste UI-ord (TEKST.md "Fælles").
export const ui = {
  menuOpen: 'Menu',
  menuClose: 'Luk',
  menuDialogLabel: 'Menu',
  navLabel: 'Hovedmenu',
  skipLink: 'Spring til indhold',
  logoAlt: business.name,
  instagram: 'Instagram',
  facebook: 'Facebook',
}

// Forsiden efter menuen (TEKST.md "Forside").
export const home = {
  familyLink: 'Historien',
  allReviews: 'Alle anmeldelser',
  allPhotos: 'Alle billeder',
  fullMenu: 'Se hele menukortet',
  footerPhoneNote: via === 'telefon' ? 'ring' : 'sms eller ring',
  footerPreorder:
    bestilling.smsModtages && bestilling.smsHeleUgen
      ? `Sms din bestilling i forvejen. Ring fra kl. ${dk(preorderStart)}`
      : `Forudbestil fra kl. ${dk(preorderStart)}`,
  packagesHeading: 'Pakker',
  packagesLabel: 'Ét nummer, hele aftensmaden',
  allPackages: 'Se alle pakker',
  kitchenHeading: 'Køkkenet',
  reviewsHeading: 'Gæsterne siger',
}

// Forsidens første skærm: krog, næste åbningstid og at det kun er afhentning.
export const top = {
  h1: 'Vietnamesisk takeaway i Hjortshøj',
  hook: 'Weekendens pakker.',
  hookSub: 'Ét nummer, hele aftensmaden.',
  weekLabel: 'Ugens pakke',
  // Statuslinjens 2. linje (pin-ikon foran).
  pickup: `Kun afhentning · ${street}`,
  // Åbent, men tæt på lukketid (grænsen er ANTAGET, hours.lateFrom).
  lateNow: 'Ring, hvis du vil hente i aften.',
}

// ── Prissprog: hvordan fordelen ved en pakke siges ────────────
// ÉT sted at skifte. Logikken står i prissprog.js; tallene regnes dér fra
// data/pakker.ts og menukortet, aldrig herfra. Valg (se design/SPAR-ANALYSE.md):
//   'medFor'    "2 hovedretter. Forårsruller og 2 sodavand med for 59 kr."  (valgt)
//   'billigere' lille tekst under prisen: "26 kr. billigere end enkeltvis" (kun forskel over 25 kr.)
//   'perPerson' "ca. 125 kr. pr. person"
//   'spar'      det gamle mærke "Spar 26 kr." på fotoet
// Ingen af dem bruger gennemstreget pris, "før" eller procenter.
export const PRIS_SPROG = 'medFor'

export const pris = {
  // Hårde mellemrum, så "med for 59 kr." aldrig deles over to linjer.
  medFor: (kr) => `med\u00a0for\u00a0${kr}\u00a0kr.`,
  // Over "I alt" i bestil-arket, og i alle sprog undtagen 'spar'.
  billigere: (kr, enkelt) => `${kr} kr. billigere end de samme retter enkeltvis (${enkelt} kr.)`,
  billigereKort: (kr) => `${kr} kr. billigere end enkeltvis`,
  billigereMin: 25,
  enkeltvis: (kr) => `Enkeltvis ${kr} kr.`,
  pakkepris: (kr) => `Pakkepris ${kr} kr.`,
  forklaringMedFor: '"Med for" er pakkeprisen minus retterne alene efter menukortet.',
}
// De øvrige sprog står for sig, så de ikke følger med i den byggede side, før
// PRIS_SPROG skifter til dem.
export const prisPerPerson = {
  linje: (kr) => `ca. ${kr} kr. pr. person`,
  en: 'Hele måltidet til én',
  forklaring: 'Prisen pr. person er pakkeprisen delt med antal personer.',
}
export const prisBilligere = {
  forklaring: '"Billigere" er forskellen til menukortets priser for det samme.',
}
export const prisSpar = {
  maerke: (kr) => `Spar ${kr} kr.`,
  ark: (pakkepris, kr, enkelt) => `${pakkepris} kr. · spar ${kr} kr. i forhold til enkeltvis ${enkelt} kr.`,
  forklaring: '"Spar" er forskellen til menukortets priser for det samme.',
}

// Pakkevæggen på forsiden og /pakker.
export const vaeg = {
  week: 'UGENS PAKKE',
  kitchenPhoto: 'Foto fra køkkenet',
  order: 'Bestil',
  allPackages: (n) => `Se alle ${n} pakker`,
  hint: 'Pakkens indhold',
}

// Tillidslinjen under pakkevæggen (kun tal og citat fra Google, se `google`).
export const tillid = {
  allReviews: 'Læs anmeldelserne',
}

// Afhentning som en fordel (forsiden, mellem Sådan bestiller du og Køkkenet).
// "Hent selv i Hjortshøj" lover intet om maden (ejerne har ikke sagt ja til "varm og klar").
export const afhent = {
  heading: 'Hent selv i Hjortshøj.',
  route: 'Rutevejledning',
  choose: bestilling.smsModtages
    ? 'Du vælger dagen. Vi svarer med, hvor lang tid der går, og du svarer ja eller nej.'
    : 'Du siger dagen, når du ringer. Vi siger, hvor lang tid der går.',
}

// Noget ekstra i posen? (forsiden)
export const ekstra = {
  heading: 'Noget ekstra i posen?',
  sub: sm ? 'Sæt det på i samme sms.' : 'Sig det, når du ringer.',
  onlyWithMain: 'Kun med en hovedret.',
}

// ── Stempelkort (forside, FAQ, bestil-arket via ark.memoStempel og /stempelkort/print) ──
// Regler og tekster er besluttet af direktøren 17.12.2026 (Rons ordre 2663:
// «put det op hjemmesiden»); ejernes accept er IKKE indhentet. 145 kr. står
// kun her. 95 kr. er hovedretterne til 95 kr. i data/pakker.ts (HOVEDRET).
const STEMPEL_MIN_KR = 145
if (laveste() < STEMPEL_MIN_KR) {
  throw new Error(
    `content.js: en pakke koster under ${STEMPEL_MIN_KR} kr. Så er "Pakker tæller også" forkert. Ret stempelkortets regler.`,
  )
}
const stempelRegler = {
  stempel: `Ét stempel pr. bestilling på mindst ${STEMPEL_MIN_KR} kr. Højst ét stempel pr. dag. Pakker tæller også.`,
  gratis: `Den gratis ret er en hovedret til op til ${HOVEDRET} kr. Vælger du en dyrere, betaler du forskellen.`,
  gyldig: 'Kortet gælder 6 måneder fra første bestilling.',
  kunKort: 'Stempel kun mod kortet. Mistet kort erstattes ikke.',
  ingenPenge: 'Kan ikke byttes til penge. Vi beholder kortet, når den gratis ret er brugt.',
}
export const stempel = {
  // Ron 17/12 (Telegram 2669): taget ned fra siden, til kortene er printet hos Palmy.
  // Sæt til true for at vise sektionen, FAQ-svaret og huskeseddel-linjen igen.
  // /stempelkort/print virker altid (noindex), så kortene kan printes.
  aktiv: false,
  minKr: STEMPEL_MIN_KR,
  heading: '6. gang er en hovedret gratis',
  intro:
    'Du får stempelkortet i posen, og første felt er en gave fra os. Bestil fem gange, så er kortet fuldt. 6. gang lægger vi en ekstra hovedret i posen, gratis.',
  stepsHeading: 'Sådan gør du',
  steps: [
    'Ring og bestil, som du plejer. Er dit kort fuldt, så sig det i telefonen og vælg din gratis hovedret.',
    'Tag kortet med, når du henter. Vi stempler, når du betaler.',
    'Når alle seks felter er fyldt, får du 6. gang en ekstra hovedret med, gratis.',
  ],
  rulesHeading: 'Reglerne',
  rules: [stempelRegler.stempel, stempelRegler.gratis, stempelRegler.gyldig, stempelRegler.kunKort, stempelRegler.ingenPenge],
  // Selve kortet (samme tekst på siden og på papir). Felt 1 er trykt som gave.
  card: {
    title: 'Palmy stempelkort',
    fields: 6,
    welcome: 'Velkommen',
    reward: `Fuldt kort: 6. gang en hovedret gratis (op til ${HOVEDRET} kr.)`,
    fine: `Ét stempel pr. bestilling på mindst ${STEMPEL_MIN_KR} kr., højst ét pr. dag. Gælder 6 måneder fra første bestilling. Kun mod kortet.`,
    contact: `Ring ${business.phoneDisplay} · ${hours.line}`,
    label: (n) => `Felt ${n}`,
  },
  faqAnswer: `Ja. Du får kortet i posen, og første felt er en gave fra os. Du får ét stempel pr. bestilling på mindst ${STEMPEL_MIN_KR} kr., højst ét om dagen, og pakker tæller også. Når kortet er fuldt, får du 6. gang en hovedret til op til ${HOVEDRET} kr. med, gratis. Kortet gælder 6 måneder fra første bestilling.`,
}

// Siden /pakker.
export const pakkerText = {
  heading: 'Pakker',
  label: 'Faste pakker til afhentning',
  lead: !bestilling.bestilAktiv
    ? `Ring og sig, hvilken pakke du vil have, dit navn og hvilken dag du henter. Vi siger, hvor lang tid der går. Du henter selv hos Palmy på ${street}, fredag eller lørdag. Vi leverer ikke.`
    : bestilling.smsModtages
      ? `Tryk Bestil, skriv navn og hentedag, og send bestillingen. Palmy svarer med, hvor lang tid der går. Du henter selv hos Palmy på ${street}, fredag eller lørdag. Vi leverer ikke.`
      : `Tryk Bestil, skriv navn og hentedag, og ring med huskesedlen foran dig. Vi siger, hvor lang tid der går. Du henter selv hos Palmy på ${street}, fredag eller lørdag. Vi leverer ikke.`,
  seeAll: 'Se pakkerne med billeder',
  weekMark: 'Ugens pakke',
  choose: 'Valgfri hovedret: vælg blandt de hovedretter, der koster 95 kr. på menukortet.',
  chooseLink: 'Se hovedretterne',
  menuNote: 'Bestil pakkens nummer. Enkeltretterne står nedenfor.',
}

// Ring-rækken nederst på siderne (designet "Ring og bestil · nummer").
export const ringRow = {
  lead: 'Ring og bestil',
  text: 'Sig dit navn, numrene du vil have, og hvilken dag du henter. Vi siger, hvor lang tid der går. Hent hos Palmy.',
}

// Anmeldelser (KOMPONENTER.md §7). Teksterne står i `google.reviews`.
export const reviewText = {
  summary: (g) => `${g.rating} på Google · ${g.count} anmeldelser`,
  checked: (g) => `Tjekket hos Google ${g.checked}`,
  source: 'Google',
  replyPrefix: 'Svar fra Palmy:',
}

// Menukortet (TEKST.md "Menu"). Retter og priser står KUN i data/menu.ts.
export const menuText = {
  pageHeading: 'Menu',
  pageLabel: 'Hele kortet',
  navLabel: 'Menukategorier',
  printButton: 'Udskriv menukortet',
  spicy: 'STÆRK',
}

// Forsidens hero (palmy_handoff INDHOLD.md / SIDE-FOR-SIDE.md).
export const hero = {
  kicker: 'Vietnamesisk køkken · Hjortshøj',
  tagline: ['Fra vores familie.', 'Til dit bord.'],
  claim: ['Hjemmelavet.', 'Hver weekend.'],
  menuCta: 'Se menukortet',
  phoneCta: 'Ring og bestil',
}

// Fælles sektioner fra palmy_handoff (INDHOLD.md "Gennemgående tekster").
export const footer = {
  pickupHeading: 'Afhentning',
  pickupText: 'Kun afhentning',
  openHeading: 'Åbent',
  orderHeading: 'Bestil',
  route: 'Rutevejledning',
  links: [
    { label: 'Pakker', href: '/pakker' },
    { label: 'Menu', href: '/menu' },
    { label: 'Anmeldelser', href: '/anmeldelser' },
    { label: 'Billeder', href: '/billeder' },
    { label: 'Om Palmy', href: '/historien' },
    { label: 'Find os', href: '/find-os' },
  ],
}

export const shared = {
  ringCta: 'Ring og bestil',
  footerPrivacy: 'Privatliv',
  rollHeading: 'Maden, som den ser ud hos os',
}

// "Sådan bestiller du" (forside og /pakker). Samme tre ting som sms-skabelonen
// beder om: navn, bestilling og hentedag. Gælder også, når man ringer.
export const steps = {
  heading: 'Sådan bestiller du',
  items: [
    sm
      ? {
          title: 'Send din bestilling',
          text: 'Vælg en pakke og tryk Bestil. Skriv navn og hentedag. Din sms-app åbner med det hele udfyldt.',
        }
      : {
          title: 'Ring og bestil',
          text: bestilling.bestilAktiv
            ? 'Tryk Bestil og skriv navn og hentedag, så har du en huskeseddel at læse op, når du ringer.'
            : 'Sig, hvilken pakke eller hvilke numre fra menukortet du vil have, dit navn og hvilken dag du henter.',
        },
    sm
      ? {
          title: 'Få svar med ventetid',
          text: bestilling.smsHeleUgen
            ? 'Palmy svarer med, hvor lang tid der går.'
            : `Vi læser sms'er fredag og lørdag fra kl.\u00a0${Number(preorderStart.slice(0, 2))}. Så svarer Palmy med, hvor lang tid der går.`,
        }
      : {
          title: 'Få ventetiden at vide',
          text: `Ring fredag og lørdag fra kl.\u00a0${Number(preorderStart.slice(0, 2))}. Vi siger, hvor lang tid der går.`,
        },
    {
      title: 'Svar ja eller nej',
      text: 'Passer ventetiden, så svar ja. Passer den ikke, så svar nej.',
    },
    {
      title: 'Hent selv hos Palmy',
      text: `${street}, ${postalCode} ${city}. ${hours.line}. Vi har ingen levering.`,
    },
  ],
  previewLabel: 'SÅDAN SER DIN SMS UD',
  // Eksempel på sms'en, linje for linje (samme felter som skabelonen).
  preview: [
    'Hej Palmy.',
    'Navn: Dit navn',
    'Bestilling: Pakke P1 Palmy for to x 1',
    'Hovedretter nr.: 3 og 10',
    'Hentes: Fredag',
  ],
  call: 'Ring og bestil',
}

// Bestil-arket (dialog). Intet gemmes; teksten sendes kun via sms:-linket.
export const ark = {
  close: 'Luk',
  noPack: 'Din bestilling',
  free: 'Bestilling (nr. og antal)',
  count: 'Antal pakker',
  mains: (n) => `Hovedretter nr. (${n} til 95 kr.)`,
  mainsHint: 'Vælg blandt hovedretterne til 95 kr.',
  mainsLink: 'Se hovedretterne',
  mainN: (i) => `Hovedret ${i}`,
  notMain: (nr) => `Nr. ${nr} er ikke en af hovedretterne til 95 kr.`,
  wishes: 'Ønsker (valgfrit)',
  wishesHint: 'Fx ris eller nudler, sodavand, kød.',
  wishesPlaceholder: 'Ris eller nudler? Sodavand? Kød?',
  missing: (n) => (n === 1 ? 'Du mangler 1 nummer. Vi spørger, når vi svarer.' : `Du mangler ${n} numre. Vi spørger, når vi svarer.`),
  newTab: '(åbner i nyt vindue)',
  snackAlone: 'Snackposen er kun sammen med en hovedret.',
  extra: 'Ekstra i posen',
  name: 'Dit navn',
  namePlaceholder: 'Fornavn er nok',
  freeError: 'Skriv, hvad du vil bestille.',
  nameError: 'Skriv dit navn, så vi ved, hvem posen er til.',
  pickup: 'Hentedag',
  pickupNote: `Du henter selv på ${street}. Vi leverer ikke.`,
  total: 'I alt',
  submit: 'Åbn sms med bestillingen',
  submitDesktop: 'Send fra din telefon',
  micro: sm
    ? 'Din egen sms-app åbner med teksten udfyldt. Du sender den selv. Siden gemmer intet af det, du skriver.'
    : 'Teksten er en huskeseddel til opkaldet. Siden gemmer intet af det, du skriver.',
  allergy: 'Spørg om allergener, når du bestiller.',
  // Genvej, når arket åbnes uden pakke (fra bundbjælken).
  weekShortcut: 'Ugens pakke',
  choose: 'Vælg',
  count2: 'Antal',
  less: 'Færre',
  more: 'Flere',
  // Bestillingens tekst: altid synlig og kan kopieres.
  viewOrder: 'Se din bestilling',
  to: `Til: ${business.phoneDisplay}`,
  copy: 'Kopiér bestilling',
  copied: 'Kopieret',
  copyFail: 'Tryk og hold på teksten for at kopiere',
  desktopLead: `Skriv en sms til ${business.phoneDisplay} med teksten herunder, eller ring.`,
  desktopOpenApp: 'Åbn i sms-app på computeren',
  inApp: `Åbner sms-appen ikke herfra, så tryk Kopiér bestilling og indsæt den i en besked til ${business.phoneDisplay}.`,
  // Efter tryk: næste skridt (siden kan ikke vide, om sms'en blev sendt).
  sentTitle: "Send sms'en i din sms-app",
  sentBody: 'Palmy svarer med, hvor lang tid der går. Svar ja eller nej. Først når Palmy har svaret, er bestillingen modtaget.',
  backTitle: "Sendte du sms'en?",
  backBody: 'Palmy svarer med, hvor lang tid der går. Svar ja eller nej.',
  help: `Åbnede din sms-app ikke, eller var teksten tom? Kopiér bestillingen og send den til ${business.phoneDisplay}, eller ring.`,
  desktopSentTitle: "Send sms'en fra din telefon",
  edit: 'Ret bestillingen',
  callInstead: `Hellere ringe? ${business.phoneDisplay}`,
  // Huskeseddel (smsModtages false).
  memoTitle: 'Din huskeseddel til opkaldet',
  memoCall: `Ring og bestil · ${business.phoneDisplay}`,
  memoHint: 'Sig det, når du ringer.',
  memoStempel: 'Husk stempelkortet, når du henter.',
  // Før bestillingen: hvad der sker bagefter (samme ord som efter tryk).
  reply: sm
    ? 'Palmy svarer med, hvor lang tid der går. Svar ja eller nej.'
    : 'Vi siger, hvor lang tid der går, når du ringer.',
  // Sent på aftenen, tæt på lukketid (ingen klokkeslætsløfte).
  late: `Det er tæt på lukketid. Ring ${business.phoneDisplay} og hør, om vi når en bestilling i aften. Du kan også bestille til næste åbne dag.`,
  preorderMicro: 'Vi tager imod forudbestilling fra kl.\u00a015 fredag og lørdag.',
  // Vises over knappen, når en sms ikke bliver læst lige nu (flaget smsHeleUgen er false).
  notReadYet: (hvornaar) => `Vi læser sms'er ${hvornaar} fra kl.\u00a015. Du får først svar da.`,
  ring: 'Hellere ringe?',
}

// Familiens tekst, ordret. Brug `historie.chapters` til visning.
const historieTekst = [
    'Palmy Spisested er en familiedrevet restaurant, startet af Thi og Nam. Med familiens opskrifter som fundament åbnede de deres vietnamesiske restaurant i Danmark, og den blev hurtigt et sted med mange glade, loyale gæster.',
    'Da livet ændrede sig, satte de restauranten på pause for at fokusere på uddannelse, arbejde og familie. Men drømmen om en dag at åbne igen forsvandt aldrig.',
    'I dag har de valgt at genåbne i Hjortshøj. Restauranten har åbent hver fredag og lørdag fra kl. 16.00 til 20.30, hvor de personligt tilbereder maden med samme kærlighed og omhu som altid.',
    'Når du besøger os, håber vi du får mere end et godt måltid, en oplevelse, hvor smagen og stemningen bringer dig tættere på vietnamesisk mad lavet med hjertet.',
]

// Historien er en rækkefølge, så den vises som tre kapitler: opskrifterne, pausen
// og genåbningen. Kapitel 2 er delt ved sætningsskiftet, så den sidste sætning
// kan stå som citat. Kapiteloverskrifterne er blot navne på afsnittene.
export const historie = {
  eyebrow: 'Historien · Familiedrevet',
  heading: 'Familien bag Palmy.',
  short: 'Thi og Nam står selv i køkkenet hver fredag og lørdag. Maden laves efter familiens opskrifter.',
  tagline: 'Fra vores køkken til dit bord.',
  lead: 'Palmy Spisested er en lille, familiedrevet vietnamesisk restaurant og takeaway i Hjortshøj ved Aarhus.',
  h2: 'Familiens opskrifter. Hver fredag og lørdag.',
  chapters: [
    { title: 'Familiens opskrifter', text: historieTekst[0] },
    {
      title: 'En pause',
      text: 'Da livet ændrede sig, satte de restauranten på pause for at fokusere på uddannelse, arbejde og familie.',
      quote: 'Men drømmen om en dag at åbne igen forsvandt aldrig.',
    },
    { title: 'Genåbnet i Hjortshøj', text: historieTekst[2] },
  ],
  outro: historieTekst[3],
  closing: 'Kom forbi og smag selv, fredag eller lørdag.',
  menuLink: 'Se menukortet',
}

// Billeder: rækkefølgen og billederne står i media.js (galleri); billedteksterne
// her, i samme rækkefølge (TEKST.md "Billeder").
export const billeder = {
  eyebrow: 'Fra køkkenet',
  heading: 'Billeder',
  follow: 'Følg med på Instagram',
  intro: 'Fra køkkenet og spisesalen, optaget hos os i Hjortshøj.',
  captions: [
    'Nr. 3 · Stegte nudler med kylling',
    'Nr. 2 · Fem små forårsruller',
    'Fra køkkenet',
    'Nr. 6 · Stegt and med ris',
    'Fra køkkenet · kort loop uden lyd',
    'Fra køkkenet',
    'Spisesalen',
    'Wokken · kort loop uden lyd',
    'Hjortshøj Stationsvej 6',
  ],
}

// Anmeldelser-siden (prototypen "Palmy Sider").
export const anmeldelser = {
  eyebrow: 'Det siger gæsterne',
  heading: 'Anmeldelser',
  // Anmeldelser uden tekst nævnes ved navn (Google: 5 stjerner).
  alsoRated: (names) => `${names.join(' og ')} gav også 5 stjerner.`,
  writeReview: 'Skriv en anmeldelse på Google',
}

// Privatlivspolitik — ordret fra prototypen (Maps-afsnittet er erstattet af
// linket til Google Maps under Cookies). Ikke juridisk gennemgået (MANGLER.md).
// `phone: true` = afsnittet slutter med telefonnummeret som link.
export const privatliv = {
  heading: 'Privatlivspolitik',
  updated: 'Senest opdateret: november 2026',
  sections: [
    {
      title: 'Dataansvarlig',
      paragraphs: [
        {
          text: `${business.name}, ${business.address}. Har du spørgsmål til denne politik, er du velkommen til at ringe på `,
          phone: true,
        },
      ],
    },
    {
      title: 'Hvilke oplysninger vi indsamler',
      paragraphs: [
        { text: 'Hjemmesiden har ingen kontaktformular, ingen brugerkonto og ingen onlinebetaling, så du giver ikke selv oplysninger til os gennem siden.' },
        { text: 'Hjemmesiden drives via Cloudflare. Som ved alle besøg på en hjemmeside modtager serveren de tekniske oplysninger, din browser altid sender, fx IP-adresse og browsertype.' },
        {
          text: sm
            ? 'Hjemmesidens egen kode indeholder ingen værktøjer til måling af besøg eller klik. Når du trykker på en knap for at ringe op eller sende en sms, åbner din telefon blot opkaldet eller din egen sms-app. Hjemmesiden ser ikke, hvad du skriver.'
            : 'Hjemmesidens egen kode indeholder ingen værktøjer til måling af besøg eller klik. Når du trykker på en knap for at ringe op, åbner din telefon blot opkaldet. Hjemmesiden ser ikke, hvad du skriver.',
        },
      ],
    },
    {
      title: 'Skrifttyper',
      paragraphs: [
        { text: 'Sidens skrifttyper ligger på selve hjemmesiden og hentes ikke fra andre tjenester. Der sendes derfor ingen oplysninger om dig til tredjepart, når skrifttyperne indlæses.' },
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        { text: 'Hjemmesiden sætter ikke selv cookies. Når du trykker på vores adresse, åbnes Google Maps i et nyt vindue, og her gælder Googles privatlivspolitik.' },
        { text: 'Restaurantens interne opslagsside til personalet gemmer en kopi af menukortet i browserens lokale lager. Den indeholder ingen oplysninger om besøgende.' },
        // Tilføjet af Ronny 11.11.2026 (menuens intro, MenuSections.jsx).
        { text: 'Menukortets lille intro-animation gemmer en markering i din browsers sessionStorage, så den kun vises én gang pr. besøg. Den indeholder ingen oplysninger om dig.' },
      ],
    },
    {
      title: 'Bestilling',
      paragraphs: [
        { text: `Bestilling og forudbestilling sker over ${via}. Vi gemmer ikke dine oplysninger digitalt gennem hjemmesiden. Din bestilling håndteres direkte af os i restauranten.` },
        // Kun når bestil-arket findes på siden (bestilling.bestilAktiv).
        ...(bestilling.bestilAktiv
          ? [
              {
                text: sm
                  ? 'Bestil-arket på hjemmesiden gemmer intet. Det åbner blot din egen sms-app med teksten udfyldt. Teksten og dit navn kan kopieres til din udklipsholder, hvis du selv trykker på Kopiér bestilling; hjemmesiden gemmer dem ikke.'
                  : 'Bestil-arket på hjemmesiden gemmer intet. Det er kun en huskeseddel på din skærm til opkaldet.',
              },
            ]
          : []),
      ],
    },
    {
      title: 'Dine rettigheder',
      paragraphs: [
        { text: 'Efter databeskyttelsesforordningen (GDPR) har du ret til indsigt i, berigtigelse af og sletning af eventuelle oplysninger, vi måtte have om dig. Hjemmesiden har ingen formularer eller brugerkonti, så vi har normalt ingen oplysninger, der er knyttet til dig ved navn. Kontakt os endelig, hvis du har spørgsmål.' },
      ],
    },
  ],
}

// 404 (TEKST.md "404").
export const notFound = {
  heading: 'Siden findes ikke',
  text: 'Adressen er måske ændret. Menukortet og telefonnummeret er de samme.',
  links: [
    { label: 'Gå til menukortet', href: '/menu' },
    { label: 'Gå til forsiden', href: '/' },
  ],
}

// Find os (TEKST.md + prototypen "Palmy Sider").
export const findOs = {
  eyebrow: 'Hjortshøj · Nord for Aarhus',
  heading: 'Vi ses i Hjortshøj.',
  pickupLabel: 'Afhentning',
  pickupText: 'Kun afhentning. Vi leverer ikke.',
  mapsCta: 'Åbn i Google Maps',
  reviewsCta: 'Se anmeldelser',
  followHeading: 'Følg med fra køkkenet',
  region: 'Nord for Aarhus.',
  qaHeading: 'Spørgsmål og svar',
}

// Spørgsmål og svar på Find os — som almindelig tekst, ingen accordion. Kun de
// to spørgsmål, TEKST.md beholder. Bruges også i FAQPage-schema (src/seo.js),
// så schemaet altid matcher det, der står på siden.
export const faq = {
  items: [
    {
      question: 'Leverer I?',
      answer: `Nej. Du bestiller på ${via} og henter selv hos os på ${street}.`,
    },
    {
      question: 'Kan jeg vælge, hvornår jeg henter?',
      answer: 'Du vælger dagen, når du bestiller. Klokkeslættet aftaler vi bagefter: Palmy svarer med, hvor lang tid der går, og du svarer ja eller nej.',
    },
    {
      question: 'Kan jeg bestille online?',
      answer: `Nej. Du bestiller på ${via}. Det går hurtigst, hvis du bestiller efter nummeret på menukortet.`,
    },
    ...(stempel.aktiv ? [{ question: 'Har I stempelkort?', answer: stempel.faqAnswer }] : []),
    {
      question: 'Hvilken slags mad laver I?',
      answer: 'Vietnamesisk mad efter familiens egne opskrifter, blandt andet hjemmelavede forårsruller, stegte nudler, Bún og rød karry. Der er også en lille børnemenu.',
    },
  ],
}

// Menudata (retter, priser, numre) bor i ./data/menu.ts — det er den eneste
// kilde til menuen, delt af kundemenuen, bestillingsvisningen og printkortet.

// Kun anmeldelser med tekst vises som citat (2 af 4 i dag).
export const reviewsWithText = google.reviews.filter((r) => r.text)

// Interne sider (noindex): /bestilling til personalet og /menu/print.
export const internt = {
  bestilling: {
    heading: 'Bestilling',
    subheading: `${business.name}, internt opslag`,
    placeholder: 'Nummer eller navn…',
    searchLabel: 'Søg efter menunummer eller retnavn',
    clear: 'Ryd søgning',
    ask: 'Spørg kunden',
    price: 'Pris',
    noMatch: (q) => `Intet match for "${q}"`,
    empty: 'Tast et menunummer eller søg på navn',
    allNumbers: 'Alle numre',
    home: 'Forsiden',
  },
  print: {
    heading: 'Menukort',
    back: 'Tilbage til menukortet',
    print: 'Udskriv / gem som PDF',
  },
  // /stempelkort/print: otte kort pr. A4 med skærelinjer. "Til ejerne" vises
  // kun på skærmen, ikke på papiret (direktørens beslutning 17.12.2026).
  stempelPrint: {
    heading: 'Stempelkort til print',
    back: 'Tilbage til forsiden',
    print: 'Udskriv / gem som PDF',
    sheetLabel: 'Otte stempelkort pr. A4 med skærelinjer',
    ownersHeading: 'Til ejerne',
    owners: [
      'Læg et kort i posen ved hver afhentning, til gæster der ikke har et.',
      `Skriv initialer og dato i næste tomme felt, når gæsten betaler en bestilling på mindst ${STEMPEL_MIN_KR} kr. Kun ét felt pr. dag.`,
      `Fuldt kort: gæsten får en hovedret til op til ${HOVEDRET} kr. gratis med i posen. Tag kortet og gem det.`,
      'Spørg jeres revisor om moms på de gratis retter. Gem de indløste kort.',
    ],
  },
}
