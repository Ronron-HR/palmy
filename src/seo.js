// ÉNESTE KILDE TIL SEO-METADATA — titler, beskrivelser, canonical, robots,
// Open Graph og JSON-LD pr. rute. Bruges to steder:
//   • scripts/prerender.mjs (via entry-server) skriver <head> ind i den
//     statiske HTML for hver rute ved build.
//   • src/hooks/useDocumentHead.js opdaterer title/description/canonical
//     ved klient-navigation mellem ruterne.
// Alle fakta (navn, adresse, tider, priser) hentes fra content.js og
// data/menu.ts — intet hardcodes her.

import { bestilling, business, faq, google, hours, social } from './content'
import { SECTIONS, dishes, getDishesBySection } from './data/menu'
import { laveste } from './data/pakker'

// Kanonisk domæne. www-varianten er den offentlige adresse; apex 301'er hertil
// (public/_redirects). Skal matche robots.txt og sitemap.xml.
export const SITE_URL = 'https://www.palmyspisested.com'
export const abs = (path = '/') => `${SITE_URL}${path}`

// Delebilledet: tre rigtige fotos og pakkernes laveste pris (scripts/make-og-pakker.mjs).
// Logo-billedet palmy-og.jpg ligger stadig i repoet (scripts/make-og.mjs).
const OG_IMAGE = {
  url: abs('/images/palmy-og-pakker.jpg'),
  width: 1200,
  height: 630,
  alt: `Nudler, forårsruller og stegt and fra Palmy. Weekendens pakker fra ${laveste()} kr. Kun afhentning i ${business.city}.`,
  type: 'image/jpeg',
}

// "sms eller telefon" / "telefon" (flaget bestilling.smsModtages).
const via = bestilling.smsModtages ? 'sms eller telefon' : 'telefon'
const bestilPaa = bestilling.smsModtages ? `på sms eller ring ${business.phoneDisplay}` : `ved at ringe på ${business.phoneDisplay}`

// Koordinater for Hjortshøj Stationsvej 6 (fra det eksisterende schema).
const GEO = { latitude: 56.2449015, longitude: 10.2683485 }

const RESTAURANT_ID = `${SITE_URL}/#restaurant`
const WEBSITE_ID = `${SITE_URL}/#website`

// ── Hjælpere ────────────────────────────────────────────────

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function openingHoursSpecification() {
  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.openDays.map((d) => DAY_NAMES[d]),
      opens: hours.openTime,
      closes: hours.closeTime,
    },
  ]
}

// Prisinterval for hovedretter (det, gæster forstår som "et måltid"), afledt
// af menudata så det aldrig kommer i utakt med kortet.
function priceRange() {
  const prices = dishes
    .filter((d) => d.section === 'hovedretter')
    .flatMap((d) => (d.price != null ? [d.price] : (d.variants ?? []).map((v) => v.price)))
  if (prices.length === 0) return undefined
  return `${Math.min(...prices)} til ${Math.max(...prices)} kr`
}

function postalAddress() {
  return {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: business.city,
    addressCountry: 'DK',
  }
}

function offer(price, name) {
  const o = { '@type': 'Offer', price, priceCurrency: 'DKK' }
  if (name) o.name = name
  return o
}

function menuItem(dish) {
  const item = {
    '@type': 'MenuItem',
    name: dish.name,
  }
  const description = [dish.description, dish.note].filter(Boolean).join(' ')
  if (description) item.description = description
  if (dish.number != null) item.identifier = dish.number
  if (dish.price != null) item.offers = offer(dish.price)
  else if (dish.variants?.length) item.offers = dish.variants.map((v) => offer(v.price, v.label))
  return item
}

export function menuSchema() {
  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu#menu`,
    name: `Menukort, ${business.name}`,
    url: abs('/menu'),
    inLanguage: 'da',
    hasMenuSection: SECTIONS.map((section) => {
      const s = {
        '@type': 'MenuSection',
        name: section.title,
        hasMenuItem: getDishesBySection(section.id).map(menuItem),
      }
      if (section.note) s.description = section.note
      return s
    }).filter((s) => s.hasMenuItem.length > 0),
  }
}

// Restaurant er en undertype af LocalBusiness; begge angives eksplicit, så
// både lokale søgninger og restaurant-specifikke funktioner rammer.
export function restaurantSchema({ fullMenu = false } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'LocalBusiness'],
    '@id': RESTAURANT_ID,
    name: business.name,
    description: `${business.name} er en familiedrevet ${business.kind} i ${business.city}. Åbent ${hours.daysLong} kl. ${hours.time.replaceAll('\u00a0', ' ')}.`,
    url: abs('/'),
    telephone: business.phone,
    servesCuisine: 'Vietnamesisk',
    priceRange: priceRange(),
    currenciesAccepted: 'DKK',
    image: [
      OG_IMAGE.url,
      abs('/images/restaurant/palmy-facade-skilt-1280x720.webp'),
      abs('/images/food/palmy-karry-i-gryden-1080x1350.webp'),
      abs('/images/restaurant/palmy-spisesal-1200x1500.webp'),
    ],
    address: postalAddress(),
    geo: { '@type': 'GeoCoordinates', ...GEO },
    hasMap: business.googleMapsUrl,
    sameAs: [social.facebook, social.instagram],
    openingHoursSpecification: openingHoursSpecification(),
    hasMenu: fullMenu ? menuSchema() : abs('/menu'),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: business.name,
    url: abs('/'),
    inLanguage: 'da',
    publisher: { '@id': RESTAURANT_ID },
  }
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

// ── Ruter ───────────────────────────────────────────────────

// Titler og beskrivelser ordret fra PALMY-INDHOLD.md §7 (Ronny, 11.11.2026).
// Interne sider og 404 (TEKST.md) bruger samme "·"-mønster.
const SITE_SUFFIX = ` · ${business.name}`

const ROUTES = {
  '/': {
    title: `${business.name} · Vietnamesisk takeaway i ${business.city}`,
    description: `Vietnamesisk takeaway i ${business.city}. Pakker til hele aftensmaden fra ${laveste()} kr. Bestil ${bestilPaa}, og hent selv fredag eller lørdag. Kun afhentning.`,
    // Delingen i en gruppe: kort, med pris og afhentning.
    og: {
      title: `Palmy · Weekendens pakker til afhentning i ${business.city}`,
      description: `Hele aftensmaden fra ${laveste()} kr. Bestil på ${via}, hent selv fredag eller lørdag.`,
    },
    robots: 'index, follow',
    jsonLd: () => [restaurantSchema(), websiteSchema()],
    sitemap: { priority: '1.0', changefreq: 'monthly' },
  },
  // Pakkernes priser er forslag (data/pakker.ts) og står derfor ikke i schema.org.
  '/pakker': {
    title: `Pakker${SITE_SUFFIX} · vietnamesisk takeaway i ${business.city}`,
    description: `Faste pakker til afhentning hos ${business.name} i ${business.city}: til én, til to og til familien. Bestil pakkens nummer på ${via}. Kun afhentning.`,
    robots: 'index, follow',
    jsonLd: () => [],
    sitemap: { priority: '0.9', changefreq: 'monthly' },
  },
  '/menu': {
    title: `Menukort${SITE_SUFFIX} · vietnamesisk mad i ${business.city}`,
    description: `Hele menukortet fra ${business.name} i ${business.city}: hjemmelavede forårsruller, stegte nudler, Bún, karry og børnemenu med priser. Ring og bestil takeaway efter nummer.`,
    robots: 'index, follow',
    jsonLd: () => [restaurantSchema({ fullMenu: true })],
    sitemap: { priority: '0.9', changefreq: 'monthly' },
  },
  '/historien': {
    title: `Om Palmy${SITE_SUFFIX} · familien bag den vietnamesiske restaurant`,
    description: `Familien bag ${business.name} i ${business.city}, startet af Thi og Nam med familiens opskrifter, sat på pause og nu genåbnet hver fredag og lørdag.`,
    robots: 'index, follow',
    jsonLd: () => [],
    sitemap: { priority: '0.7', changefreq: 'yearly' },
  },
  '/billeder': {
    title: `Billeder${SITE_SUFFIX} · fra køkkenet og spisesalen`,
    description: `Billeder og korte videoer fra køkkenet og spisesalen hos ${business.name} i ${business.city}.`,
    robots: 'index, follow',
    jsonLd: () => [],
    sitemap: { priority: '0.6', changefreq: 'monthly' },
  },
  '/anmeldelser': {
    title: `Anmeldelser${SITE_SUFFIX} · det siger gæsterne`,
    description: `Læs gæsternes Google-anmeldelser af ${business.name} i ${business.city}, ${google.rating} i gennemsnit, og skriv din egen.`,
    robots: 'index, follow',
    jsonLd: () => [],
    sitemap: { priority: '0.6', changefreq: 'monthly' },
  },
  // Spørgsmålene står som tekst på siden → FAQPage-schema her (ikke forsiden).
  '/find-os': {
    title: `Find os${SITE_SUFFIX} i ${business.city}`,
    description: `${business.address}. Åbent ${hours.line.toLowerCase().replaceAll('\u00a0', ' ')}. Ring og bestil på ${business.phoneDisplay}.`,
    robots: 'index, follow',
    jsonLd: () => [restaurantSchema(), faqSchema()],
    sitemap: { priority: '0.8', changefreq: 'yearly' },
  },
  '/privatliv': {
    title: `Privatlivspolitik${SITE_SUFFIX}`,
    description: `Sådan håndterer ${business.name} i ${business.city} dine oplysninger. Om hosting, skrifttyper og cookies.`,
    robots: 'index, follow',
    jsonLd: () => [],
    sitemap: { priority: '0.2', changefreq: 'yearly' },
  },
  // Interne/duplikerede visninger — prerenderes så de virker uden JS, men
  // holdes ude af Google og af sitemap.
  '/menu/print': {
    title: `Menukort til print${SITE_SUFFIX}`,
    description: `Printvenlig udgave af menukortet fra ${business.name}.`,
    robots: 'noindex, follow',
    jsonLd: () => [],
  },
  '/stempelkort/print': {
    title: `Stempelkort til print${SITE_SUFFIX}`,
    description: `Printvenlig udgave af stempelkortet fra ${business.name}.`,
    robots: 'noindex, follow',
    jsonLd: () => [],
  },
  '/bestilling': {
    title: `Bestilling, internt opslag${SITE_SUFFIX}`,
    description: `Internt opslagsværktøj til personalet hos ${business.name}.`,
    robots: 'noindex, nofollow',
    jsonLd: () => [],
  },
  '/404': {
    title: `Siden findes ikke${SITE_SUFFIX}`,
    description: `Siden findes ikke. Menukortet og telefonnummeret hos ${business.name} i ${business.city} er de samme.`,
    robots: 'noindex, follow',
    jsonLd: () => [],
  },
}

// Ruter der findes som rigtige sider. Alt andet er 404.
export const KNOWN_PATHS = Object.keys(ROUTES).filter((p) => p !== '/404')

export function getRouteSeo(pathname) {
  const route = ROUTES[pathname] ?? ROUTES['/404']
  const isKnown = Boolean(ROUTES[pathname]) && pathname !== '/404'
  return {
    ...route,
    pathname: isKnown ? pathname : '/404',
    // En 404 har ingen kanonisk adresse — tagget udelades helt.
    canonical: isKnown ? abs(pathname) : null,
  }
}

// Ruter → filnavne i dist/. Cloudflare Pages serverer `menu.html` på /menu og
// 308'er /menu/ → /menu — dvs. URL'en UDEN trailing slash bliver den rigtige,
// præcis som canonical/sitemap siger. (Med `menu/index.html` ville Pages
// gøre det omvendte og sende /menu videre til /menu/.) /404.html bruges til
// alt, der ikke findes.
export const PRERENDER_ROUTES = [
  { path: '/', file: 'index.html' },
  { path: '/pakker', file: 'pakker.html' },
  { path: '/menu', file: 'menu.html' },
  { path: '/historien', file: 'historien.html' },
  { path: '/billeder', file: 'billeder.html' },
  { path: '/anmeldelser', file: 'anmeldelser.html' },
  { path: '/find-os', file: 'find-os.html' },
  { path: '/privatliv', file: 'privatliv.html' },
  { path: '/menu/print', file: 'menu/print.html' },
  { path: '/stempelkort/print', file: 'stempelkort/print.html' },
  { path: '/bestilling', file: 'bestilling.html' },
  { path: '/404', file: '404.html' },
]

// ── HTML-generering (kun til prerender) ─────────────────────

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// JSON-LD må ikke kunne lukke sit eget <script>-tag.
function jsonLdScript(obj) {
  const json = JSON.stringify(obj).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}

export function renderHead(pathname) {
  const seo = getRouteSeo(pathname)
  const tags = [
    `<title>${escapeText(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeAttr(seo.robots)}" />`,
    ...(seo.canonical ? [`<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`] : []),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeAttr(business.name)}" />`,
    `<meta property="og:locale" content="da_DK" />`,
    `<meta property="og:title" content="${escapeAttr(seo.og?.title ?? seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.og?.description ?? seo.description)}" />`,
    ...(seo.canonical ? [`<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`] : []),
    `<meta property="og:image" content="${escapeAttr(OG_IMAGE.url)}" />`,
    `<meta property="og:image:type" content="${OG_IMAGE.type}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.og?.title ?? seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.og?.description ?? seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(OG_IMAGE.url)}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(OG_IMAGE.alt)}" />`,
    ...seo.jsonLd().map(jsonLdScript),
  ]
  return tags.join('\n    ')
}

export function renderSitemap(lastmod) {
  const urls = KNOWN_PATHS.filter((p) => ROUTES[p].sitemap).map((p) => {
    const { priority, changefreq } = ROUTES[p].sitemap
    return [
      '  <url>',
      `    <loc>${escapeText(abs(p))}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
