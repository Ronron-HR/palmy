// Sms-bestilling uden tabte ordrer: linkformat pr. platform og miljøet, siden
// kører i. Rene funktioner, så de kan prøves med faste user agents. Intet
// gemmes (ingen localStorage, cookies eller måling).
//
// Ingen kan garantere, at et sms:-link åbner sms-appen med teksten udfyldt på
// hver eneste telefon og i hver app-browser. Derfor står bestillingens tekst
// altid synligt, kan kopieres, og nummeret og "Ring" er ét tryk væk (BestilArk).

import { business } from './content'

/** 'ios' | 'android' | 'andet' */
export function platformFra({ userAgent = '', platform = '', maxTouchPoints = 0 } = {}) {
  if (/iPhone|iPad|iPod/.test(userAgent)) return 'ios'
  // iPadOS udgiver sig for en Mac, men har berøring.
  if (platform === 'MacIntel' && maxTouchPoints > 1) return 'ios'
  if (/Android/.test(userAgent)) return 'android'
  return 'andet'
}

/** Facebook, Instagram og Messenger: app-browsere, der kan blokere sms:-links. */
export const erIndbygget = (userAgent = '') => /FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger/i.test(userAgent)

/**
 * sms-linket for en platform. iPhone læser "&body=", Android "?body=", og alt
 * andet får "?&body=", der rapporteres at virke begge steder. Teksten URL-kodes
 * (æ, ø, å og linjeskift).
 */
export function smsHref(body, platform = 'andet', nummer = business.phoneHref) {
  const kodet = encodeURIComponent(body)
  if (platform === 'ios') return `sms:${nummer}&body=${kodet}`
  if (platform === 'android') return `sms:${nummer}?body=${kodet}`
  return `sms:${nummer}?&body=${kodet}`
}

/** Miljøet i browseren: platform, app-browser og computer (mus uden mobil). */
export function laesMiljoe() {
  const platform = platformFra({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
  })
  const mus = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  return { platform, indbygget: erIndbygget(navigator.userAgent), computer: platform === 'andet' && mus }
}
