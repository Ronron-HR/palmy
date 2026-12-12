// ÉNESTE KILDE TIL MENUDATA — Kundemenu, Bestillingsvisning og Printlayout
// renderes alle ud fra dette ét sted. Ret KUN her.
//
// ⚠️ Numrene 1–21 er dem der står på det trykte kort. Stamkunder bestiller
// efter dem i telefonen. De må IKKE ændres, omnummereres eller sorteres om.
// Numre er DATA, ikke visningsrækkefølge — retter renderes altid i deres
// sektionsrækkefølge (array-rækkefølgen nedenfor), aldrig sorteret på nummer.

export type Variant = {
  label: string // fx "Med kylling", "Med and", "1 stk."
  price: number // DKK
}

// Rettenummeret er TEKST, præcis som det står på kortet (så fx "12a" eller
// "7." kan bevares tegn for tegn). Det er adskilt fra `id`, som kun er en
// intern React-/opslagsnøgle og aldrig vises.
type DishSource = {
  number: string | null // menunummeret som tekst; null for retter uden nummer
  name: string
  description?: string // kursiv undertekst
  price?: number // kun hvis retten har ÉN fast pris
  variants?: Variant[] // valg MED prisforskel
  choices?: string[] // valg UDEN prisforskel, fx ["Ris", "Nudler"]
  spicy?: boolean
  section: SectionId
  note?: string // fri note, fx "Kan serveres med ris eller risnudler."
}

export type Dish = DishSource & {
  id: string // intern nøgle, fx "tilbehoer-ekstra-ris" — ALDRIG et rettenummer
}

export type SectionId =
  | 'forretter'
  | 'hovedretter'
  | 'ekstra-retter'
  | 'boernemenu'
  | 'drikkevarer'
  | 'tilbehoer'

export type Section = {
  id: SectionId
  title: string
  note?: string // sektionsnote, vises under sektionsoverskriften
}

// Sektionsrækkefølge for ALLE visninger: Forretter → Hovedretter →
// Ekstra retter → Børnemenu → Drikkevarer → Ekstra tilbehør.
export const SECTIONS: Section[] = [
  { id: 'forretter', title: 'Forretter' },
  {
    id: 'hovedretter',
    title: 'Hovedretter',
    note: 'Alle retter serveres med ris eller nudler',
  },
  { id: 'ekstra-retter', title: 'Ekstra retter' },
  { id: 'boernemenu', title: 'Børnemenu' },
  { id: 'drikkevarer', title: 'Drikkevarer' },
  { id: 'tilbehoer', title: 'Ekstra tilbehør' },
]

const source: DishSource[] = [
  // ── FORRETTER ─────────────────────────────────────────────
  {
    number: '1',
    name: 'Hjemmelavede Luksus Forårsruller',
    description: 'Med rejer, kylling, hakket oksekød, skinke og grøntsager',
    variants: [
      { label: '1 stk.', price: 45 },
      { label: '3 stk.', price: 120 },
    ],
    section: 'forretter',
  },
  {
    number: '2',
    name: 'Hjemmelavede Fem Små Forårsruller',
    description:
      'Med hakket svinekød, æg, løg, hvidløgspulver, asiatiske svampe og gulerødder. Serveres med sød chilisauce',
    price: 45,
    section: 'forretter',
  },

  // ── HOVEDRETTER (sektionsnote: se SECTIONS) ─────────────────
  {
    // Ronny 11.11.2026: cashewnødder er inkluderet i 95 kr. (kortets "+10 kr"
    // gælder ikke længere).
    number: '3',
    name: 'Stegte nudler med kylling, grøntsager og cashewnødder',
    price: 95,
    section: 'hovedretter',
  },
  {
    number: '4',
    name: 'Stegte nudler med oksekød og grøntsager',
    price: 95,
    section: 'hovedretter',
  },
  {
    number: '5',
    name: 'Stegte ris med skinke, rejer, gulerødder, ærter og æg',
    price: 95,
    section: 'hovedretter',
  },
  {
    number: '6',
    name: 'Stegt and med ris eller nudler og kinesisk sød sauce',
    description: 'Med champignon, løg, porre, bambusskud, majs, rød og grøn peberfrugt',
    note: 'Vælg ris eller nudler',
    price: 115,
    choices: ['Ris', 'Nudler'], // bruges af /bestilling
    section: 'hovedretter',
  },
  {
    number: '7',
    name: 'Indbagte store rejer med sur-sød sauce (ris)',
    variants: [{ label: '5 stk.', price: 95 }],
    section: 'hovedretter',
  },
  {
    // Ronny 11.11.2026: hjemmesidens tekst bevares, uden kortets "-5 stk".
    number: '8',
    name: 'Risnudler med rejer og grøntsager',
    description:
      'Tom Yum Goong, med løg, porre, bambusskud, majs, rød chili og svampe',
    price: 95,
    spicy: true,
    section: 'hovedretter',
  },
  {
    number: '9',
    name: 'Ris med stegt kylling, grøntsager, ingefær og chili',
    price: 95,
    section: 'hovedretter',
  },
  {
    number: '10',
    name: 'Oksekød eller kylling med peberfrugt, løg og bambus i rød karry',
    note: 'Vælg oksekød eller kylling',
    price: 95,
    spicy: true,
    choices: ['Oksekød', 'Kylling'], // bruges af /bestilling
    section: 'hovedretter',
  },
  {
    number: '11',
    name: 'Rød karry med ris eller risnudler',
    description: 'Med bambus, chili, bennespirer, champignon og kokosmælk',
    variants: [
      { label: 'And', price: 115 },
      { label: 'Kylling', price: 95 },
      { label: 'Oksekød', price: 95 },
    ],
    // Bevidst ingen `choices`. Noten er tilføjet efter Ronnys ønske (14.11.2026),
    // med samme ordlyd som nr. 13.
    note: 'Kan serveres med ris eller nudler',
    section: 'hovedretter',
  },
  {
    number: '12',
    name: 'Vietnamesisk Bún Special',
    description:
      'Grillet svinekød, hjemmelavede forårsruller, friske grøntsager, peanuts og hjemmelavet fiskesauce med chili, hvidløg og gulerødder',
    price: 110,
    section: 'hovedretter',
  },
  {
    number: '13',
    name: 'Tom Kha Gai',
    description: 'Kokosmælksuppe med kylling, champignon, chili og bennespirer',
    variants: [
      { label: 'Kylling', price: 95 },
      { label: 'Rejer', price: 105 },
    ],
    // Ordret som på det trykte kort — derfor `note` og ikke `choices`.
    note: 'Kan serveres med ris eller nudler',
    section: 'hovedretter',
  },
  // Nr. 18 og 19 hører til Hovedretter, selvom de står talmæssigt efter
  // Børnemenu — det er korrekt og skal bevares, jf. det trykte kort.
  {
    number: '18',
    name: 'Indbagt kylling med sur-sød sauce (ris)',
    variants: [{ label: '8 stk.', price: 95 }],
    section: 'hovedretter',
  },
  {
    number: '19',
    name: 'Kylling satay med ris og peanut sauce',
    price: 95,
    section: 'hovedretter',
  },
  {
    number: '20',
    name: 'Kyllingespyd med pommes frites',
    price: 89,
    section: 'hovedretter',
  },
  {
    // Ronny 11.11.2026: hjemmesidens beskrivelse bevares.
    number: '21',
    name: 'Grøn karry med risnudler eller ris',
    description:
      'Med kokosmælk, svampe, bambusskud, majs, rød og grøn peberfrugt, porre og løg',
    variants: [
      { label: 'Kylling', price: 95 },
      { label: 'Oksekød', price: 100 },
      { label: 'And', price: 110 },
    ],
    section: 'hovedretter',
  },

  // ── EKSTRA RETTER ────────────────────────────────────────
  {
    number: '14',
    name: '½ grillkylling med pommes frites',
    price: 80,
    section: 'ekstra-retter',
  },
  {
    number: '15',
    name: 'Pommes frites (stor)',
    price: 35,
    section: 'ekstra-retter',
  },

  // ── BØRNEMENU ────────────────────────────────────────────
  {
    // Nr. 16 står som på kortet: én pris, og valget kylling/oksekød i
    // beskrivelsen. `choices` beholdes, så /bestilling stadig spørger.
    number: '16',
    name: 'Crispy Burger',
    description: 'Kylling eller oksekød, med salat, agurk og pommes frites og ketchup',
    price: 79,
    choices: ['Kylling', 'Oksekød'], // bruges af /bestilling
    section: 'boernemenu',
  },
  {
    number: '17',
    name: 'Chicken Nuggets (7 stk.)',
    description: 'Med pommes frites og ketchup',
    price: 69,
    section: 'boernemenu',
  },

  // ── DRIKKEVARER (uden nummer) ────────────────────────────
  {
    number: null,
    name: 'Vand',
    price: 20,
    section: 'drikkevarer',
  },
  {
    number: null,
    name: 'Sodavand',
    price: 20,
    section: 'drikkevarer',
  },

  // ── EKSTRA TILBEHØR (uden numre) ─────────────────────────
  { number: null, name: 'Ekstra ris', price: 20, section: 'tilbehoer' },
  { number: null, name: 'Ekstra nudler', price: 20, section: 'tilbehoer' },
  { number: null, name: 'Ekstra kylling', price: 25, section: 'tilbehoer' },
  { number: null, name: 'Ekstra svinekød', price: 25, section: 'tilbehoer' },
  { number: null, name: 'Ekstra oksekød', price: 25, section: 'tilbehoer' },
  { number: null, name: 'Ekstra and', price: 30, section: 'tilbehoer' },
  { number: null, name: 'Ekstra peanuts', price: 10, section: 'tilbehoer' },
  {
    number: null,
    name: 'Ekstra sur-sød sauce',
    price: 10,
    section: 'tilbehoer',
  },
  {
    number: null,
    name: 'Rejechips',
    variants: [{ label: 'pose', price: 15 }],
    section: 'tilbehoer',
  },
]

// Intern nøgle afledt af sektion + navn (ikke af array-indeks og ikke af
// nummeret), så den er stabil og aldrig kan forveksles med et rettenummer.
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'oe')
    .replace(/å/g, 'aa')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const dishes: Dish[] = source.map((dish) => ({
  ...dish,
  id: `${dish.section}-${slug(dish.name)}`,
}))

// ── Nummer-integritet ────────────────────────────────────────
// Håndhæves i koden, ikke kun i en kommentar: fejler build/dev øjeblikkeligt
// hvis to retter deler et nummer, eller hvis et nummer i 1–21 mangler.
const REQUIRED_NUMBER_RANGE = { min: 1, max: 21 } as const

function assertMenuNumberIntegrity(allDishes: Dish[]): void {
  const ids = new Set<string>()
  for (const dish of allDishes) {
    if (ids.has(dish.id)) throw new Error(`menu.ts: intern id "${dish.id}" er ikke unik.`)
    ids.add(dish.id)
  }

  const ownerOf = new Map<string, string>()

  for (const dish of allDishes) {
    if (dish.number == null) continue
    const existing = ownerOf.get(dish.number)
    if (existing) {
      throw new Error(
        `menu.ts: nummer ${dish.number} bruges af både "${existing}" og "${dish.name}". ` +
          'Menunumre er data fra det trykte kort og må aldrig genbruges.',
      )
    }
    ownerOf.set(dish.number, dish.name)
  }

  const missing: number[] = []
  for (let n = REQUIRED_NUMBER_RANGE.min; n <= REQUIRED_NUMBER_RANGE.max; n++) {
    if (!ownerOf.has(String(n))) missing.push(n)
  }
  if (missing.length > 0) {
    throw new Error(
      `menu.ts: nummer ${missing.join(', ')} mangler. Det trykte kort bruger ` +
        `${REQUIRED_NUMBER_RANGE.min} til ${REQUIRED_NUMBER_RANGE.max}, og hvert nummer skal findes præcis én gang.`,
    )
  }
}

assertMenuNumberIntegrity(dishes)

// ── Afledte opslag ───────────────────────────────────────────

// Opslag på rettenummer som TEKST, fx dishesByNumber.get('6').
export const dishesByNumber: Map<string, Dish> = new Map(
  dishes.filter((d): d is Dish & { number: string } => d.number != null).map((d) => [d.number, d]),
)

export function getDishesBySection(id: SectionId): Dish[] {
  return dishes.filter((d) => d.section === id)
}

/** Pris skrives altid sådan: "95 kr." (TEKST.md). */
export const formatKr = (price: number): string => `${price} kr.`

/** Prislinjer som på kortet: "95 kr." eller "And 115 kr." — én pr. variant. */
export function getPriceLines(dish: Dish): string[] {
  if (dish.price != null) return [formatKr(dish.price)]
  return (dish.variants ?? []).map((v) => `${v.label} ${formatKr(v.price)}`)
}

/** Kompakt prisvisning til lister hvor der ikke er plads til alle varianter. */
export function getDisplayPrice(dish: Dish): string {
  if (dish.price != null) return `${dish.price} kr`
  if (dish.variants && dish.variants.length > 0) {
    const lowest = Math.min(...dish.variants.map((v) => v.price))
    return `fra ${lowest} kr`
  }
  return ''
}

/** "Ris, Nudler eller Risnudler" — bruges i bestillingsvisningens spørgsmål. */
export function formatChoicesQuestion(choices: string[]): string {
  if (choices.length === 0) return ''
  if (choices.length === 1) return choices[0]
  return `${choices.slice(0, -1).join(', ')} eller ${choices[choices.length - 1]}`
}
