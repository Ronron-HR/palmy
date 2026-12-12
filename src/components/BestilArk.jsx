import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { afhentningsdage, foersteHentedag, HORISONT_DAGE, smsLaesesNu } from '../aabning'
import { ark, bestilling, business, sms } from '../content'
import { formatKr } from '../data/menu'
import { erHovedretTil95, tilkoeb, ugensPakke, valgfrieRetter } from '../data/pakker'
import { BestilContext } from '../hooks/useBestil'
import { arkSammenligning, flisLinje } from '../prissprog'
import { laesMiljoe, smsHref } from '../sms'

// Bestil-arket: en lille dialog, hvor gæsten vælger, skriver navn og hentetid,
// og så åbner sin egen sms-app med teksten udfyldt. Ingen server, intet
// gemmes (hverken i localStorage, sessionStorage, cookies eller målinger, og
// "efter tryk"-tilstanden holdes kun i hukommelsen); teksten sendes kun via
// sms:-linket. Uden JavaScript er flisens href stadig sms-skabelonen (SmsLink).
//
// Sms-linket er en genvej, ikke den eneste vej (design/SMS-ROBUSTHED.md):
// bestillingens tekst kan altid ses og kopieres, nummeret og "Ring" er ét tryk
// væk, og efter tryk siger arket, at bestillingen først er modtaget, når
// Palmy svarer. Uden sms (bestilling.smsModtages false) eller uden hentetider
// er arket en huskeseddel med "Ring og bestil" som hovedknap.
//
// Native <dialog> med showModal(): fokus fanges, Esc lukker, og fokus går
// tilbage til det, der åbnede arket. Indholdet monteres først ved åbning, så
// den prerenderede HTML ikke indeholder dagens tider.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const TAL = ['', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv']
const tilOrd = (n) => TAL[n] || String(n)

const ekstraNavn = (t) => `${t.navn} x 1`
const MAX_ANTAL = 5
// Hvis siden ikke er skjult så længe efter tryk, åbnede sms-appen sandsynligvis ikke (skøn, ikke bevis).
const HJAELP_EFTER_MS = 2000

function Chevron({ op }) {
  return (
    <svg className="ark-chev" viewBox="0 0 14 14" aria-hidden="true" focusable="false" data-op={op ? '' : undefined}>
      <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

// Bestillingens tekst, præcis som den sendes, med modtageren over.
function Tekstboks({ body, tekstRef, stor = false }) {
  return (
    <div className="ark-tekstboks">
      {!stor && <p className="ark-til tabular-nums">{ark.to}</p>}
      <pre ref={tekstRef} className={stor ? 'ark-tekst ark-tekst-stor' : 'ark-tekst'} tabIndex={0}>
        {body}
      </pre>
    </div>
  )
}

function KopiKnap({ kopi, onKopier }) {
  return (
    <>
      <button type="button" className="btn-line press ark-kopi" onClick={onKopier}>
        {kopi === 'ok' ? ark.copied : ark.copy}
      </button>
      <span className="sr-only" role="status">
        {kopi === 'ok' ? ark.copied : ''}
      </span>
    </>
  )
}

function ArkIndhold({ pakke: pakkeProp, onLuk, ankerRef }) {
  // Tidspunktet og miljøet tages én gang, når arket åbnes.
  const [nu] = useState(() => new Date())
  const [miljoe] = useState(laesMiljoe)
  const dage = useMemo(() => afhentningsdage(nu), [nu])
  const ugens = useMemo(() => ugensPakke(foersteHentedag(nu)), [nu])

  const [pakke, setPakke] = useState(pakkeProp)
  const [antal, setAntal] = useState(1)
  const [retter, setRetter] = useState([])
  const [tekstValg, setTekstValg] = useState('')
  const [fri, setFri] = useState('')
  const [valgte, setValgte] = useState([])
  const [oensker, setOensker] = useState('')
  const [navn, setNavn] = useState('')
  const [dagNr, setDagNr] = useState(0)
  const [tid, setTid] = useState('')
  const [visFejl, setVisFejl] = useState(false)

  // Opkald i stedet for sms: nummeret kan ikke modtage sms, eller der er ingen hentetider.
  const ingenHentetider = dage.length === 0
  const ringTilstand = !bestilling.smsModtages || ingenHentetider
  const huskeseddel = !bestilling.smsModtages
  // Computer: ingen sms-app at åbne; teksten vises, og gæsten sender fra sin telefon.
  const computer = miljoe.computer && !ringTilstand

  const [fase, setFase] = useState('form') // 'form' | 'sendt'
  const [tilbage, setTilbage] = useState(false) // kom tilbage fra sms-appen
  const [ikkeSkjult, setIkkeSkjult] = useState(false) // sms-appen åbnede sandsynligvis ikke
  const [visTekst, setVisTekst] = useState(computer || miljoe.indbygget || huskeseddel)
  const [kopi, setKopi] = useState('ingen') // 'ingen' | 'ok' | 'fejl'

  const navnRef = useRef(null)
  const tidRef = useRef(null)
  const friRef = useRef(null)
  const tekstRef = useRef(null)
  const titelRef = useRef(null)
  const harTrykket = useRef(false)
  const forladt = useRef(false)
  const timere = useRef([])
  const kopiTimer = useRef(0)
  const forsteFase = useRef(true)

  const dag = dage[dagNr] ?? dage[0]
  const gyldigTid = dag?.tider.includes(tid) ? tid : ''
  const antalRetter = pakke ? valgfrieRetter(pakke) * antal : 0
  const retterListe = Array.from({ length: antalRetter }, (_, i) => (retter[i] ?? '').trim())
  const udfyldteRetter = retterListe.filter(Boolean)
  const ugyldigeRetter = udfyldteRetter.filter((nr) => !erHovedretTil95(nr))
  const valg = antalRetter > 0 ? sms.opremsning(udfyldteRetter) : tekstValg.trim()
  const mangler = antalRetter - udfyldteRetter.length
  const laeses = useMemo(() => smsLaesesNu(nu, bestilling.smsHeleUgen), [nu])
  const ekstra = tilkoeb.filter((t) => valgte.includes(t.id))
  const hentes = dag && gyldigTid ? `${dag.label} kl. ${gyldigTid}` : ''

  const body = sms.arkBody({
    pakke,
    antal,
    valg,
    fri: fri.trim(),
    navn: navn.trim(),
    oensker: oensker.trim(),
    ekstra: ekstra.map(ekstraNavn),
    hentes,
  })
  const href = smsHref(body, miljoe.platform)

  const navnMangler = navn.trim() === ''
  const tidMangler = gyldigTid === ''
  const friMangler = !pakke && fri.trim() === ''
  const total = pakke ? pakke.pris * antal + ekstra.reduce((s, t) => s + t.pris, 0) : null
  const linje = pakke ? flisLinje(pakke) : null

  // Timere ryddes, når arket lukkes.
  useEffect(() => {
    const liste = timere.current
    return () => {
      liste.forEach((t) => window.clearTimeout(t))
      window.clearTimeout(kopiTimer.current)
    }
  }, [])

  // Når gæsten forlader siden (sms-appen åbnede) og kommer tilbage.
  useEffect(() => {
    const paaSkift = () => {
      if (!harTrykket.current) return
      if (document.visibilityState === 'hidden') {
        forladt.current = true
        setIkkeSkjult(false)
      } else if (forladt.current) {
        setTilbage(true)
      }
    }
    document.addEventListener('visibilitychange', paaSkift)
    return () => document.removeEventListener('visibilitychange', paaSkift)
  }, [])

  // Kopiering afvist: marker teksten, så gæsten kan trykke og holde.
  useEffect(() => {
    const boks = tekstRef.current
    if (kopi !== 'fejl' || !boks) return
    const markering = window.getSelection()
    const omraade = document.createRange()
    omraade.selectNodeContents(boks)
    markering?.removeAllRanges()
    markering?.addRange(omraade)
  }, [kopi, visTekst, fase])

  // Fokus til overskriften, når arket skifter til "næste skridt" og tilbage.
  useEffect(() => {
    if (forsteFase.current) {
      forsteFase.current = false
      return
    }
    titelRef.current?.focus()
  }, [fase])

  // Mangler navn, hentetid eller bestilling: vis fejlene og stop. Opkald kræver intet.
  const afvis = () => {
    if (ringTilstand || (!navnMangler && !tidMangler && !friMangler)) return false
    setVisFejl(true)
    // Fokus til første felt, der mangler (efter fejlteksten er vist).
    const felt = friMangler ? friRef.current : navnMangler ? navnRef.current : tidRef.current
    requestAnimationFrame(() => felt?.focus())
    return true
  }

  const onSend = (event) => {
    if (afvis()) {
      event.preventDefault()
      return
    }
    // sms:-linket åbnes af browseren. Arket skifter først bagefter, så linket ikke fjernes midt i trykket.
    harTrykket.current = true
    forladt.current = false
    setTilbage(false)
    setIkkeSkjult(false)
    timere.current.push(window.setTimeout(() => setFase('sendt'), 0))
    timere.current.push(
      window.setTimeout(() => {
        if (!forladt.current) setIkkeSkjult(true)
      }, HJAELP_EFTER_MS),
    )
  }

  // Computer: der er intet at åbne; vis teksten og at den sendes fra telefonen.
  const onComputer = () => {
    if (afvis()) return
    setFase('sendt')
  }

  const onKopier = async () => {
    if (afvis()) return
    window.clearTimeout(kopiTimer.current)
    try {
      await navigator.clipboard.writeText(body)
      setKopi('ok')
      kopiTimer.current = window.setTimeout(() => setKopi('ingen'), 2000)
    } catch {
      // Udklipsholderen blev afvist (fx i en app-browser): vis teksten markeret.
      setVisTekst(true)
      setKopi('fejl')
    }
  }

  const skiftRet = (i, v) => setRetter((r) => Object.assign([...r], { [i]: v.replace(/[^0-9]/g, '') }))
  const skiftEkstra = (id) => setValgte((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]))

  const titel = fase === 'sendt'
    ? computer
      ? ark.desktopSentTitle
      : tilbage
        ? ark.backTitle
        : ark.sentTitle
    : huskeseddel
      ? ark.memoTitle
      : pakke
        ? pakke.navn
        : ark.noPack

  const kopiHint = kopi === 'fejl' && (
    <p className="ark-warn" role="status">
      {ark.copyFail}
    </p>
  )

  const ringLink = (
    <a href={`tel:${business.phoneHref}`} className="ark-ring tabular-nums">
      {ark.callInstead}
    </a>
  )

  // ── Efter tryk: næste skridt ──────────────────────────────
  if (fase === 'sendt') {
    return (
      <div className="ark-form">
        <div className="ark-scroll">
          <div className="ark-head">
            <h2 id="ark-titel" ref={titelRef} tabIndex={-1} className="ark-title">
              {titel}
            </h2>
            <button type="button" className="ark-luk" onClick={onLuk}>
              {ark.close}
            </button>
          </div>
          {computer ? (
            <p className="ark-lead">{ark.desktopLead}</p>
          ) : (
            <>
              {ikkeSkjult && (
                <p className="ark-notice ark-hjaelp-frem" role="status">
                  {ark.help}
                </p>
              )}
              <p className="ark-lead">{tilbage ? ark.backBody : ark.sentBody}</p>
              {!ikkeSkjult && !tilbage && <p className="ark-micro">{ark.help}</p>}
            </>
          )}
          <Tekstboks body={body} tekstRef={tekstRef} />
          <div className="ark-raekke ark-raekke-en">
            <KopiKnap kopi={kopi} onKopier={onKopier} />
            {ringLink}
          </div>
          {kopiHint}
        </div>
        <div className="ark-foot ark-foot-to">
          <button type="button" className="btn-line press" onClick={() => setFase('form')}>
            {ark.edit}
          </button>
          <button type="button" className="btn-fill press" onClick={onLuk}>
            {ark.close}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        ankerRef.current?.click()
      }}
      noValidate
      className="ark-form"
    >
      <div className="ark-scroll">
        <div className="ark-head">
          <h2 id="ark-titel" ref={titelRef} tabIndex={-1} className="ark-title">
            {titel}
          </h2>
          <button type="button" className="ark-luk" onClick={onLuk}>
            {ark.close}
          </button>
        </div>
        {pakke && (
          <p className="ark-sub tabular-nums">
            {pakke.nr} · {linje.tekst} {linje.fremhaev}
          </p>
        )}

        {!pakke && (
          <div className="ark-field">
            <p className="ark-uge">
              <span>
                <span className="ark-uge-lbl">{ark.weekShortcut}</span>
                <b>{ugens.navn}</b>
                <span className="tabular-nums">, {formatKr(ugens.pris)}</span>
              </span>
              <button type="button" className="btn-line press btn-line-sm" onClick={() => setPakke(ugens)}>
                {ark.choose}
                <span className="sr-only"> {ugens.navn}</span>
              </button>
            </p>
            <label htmlFor="ark-fri" className="ark-lbl">
              {ark.free}
            </label>
            <textarea
              ref={friRef}
              id="ark-fri"
              rows={2}
              className="ark-inp ark-area"
              value={fri}
              onChange={(e) => setFri(e.target.value)}
              aria-invalid={visFejl && friMangler ? 'true' : undefined}
              autoComplete="off"
            />
            {visFejl && friMangler && (
              <p className="ark-err" role="alert">
                {ark.freeError}
              </p>
            )}
            <p className="ark-micro">{ark.allergy}</p>
          </div>
        )}

        {antalRetter > 0 && (
          <fieldset className="ark-field">
            <legend className="ark-lbl">{ark.mains(tilOrd(antalRetter))}</legend>
            <div className="ark-grid">
              {retterListe.map((v, i) => (
                <input
                  key={i}
                  className="ark-inp tabular-nums"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={2}
                  autoComplete="off"
                  aria-label={ark.mainN(i + 1)}
                  value={retter[i] ?? ''}
                  onChange={(e) => skiftRet(i, e.target.value)}
                  aria-invalid={v && !erHovedretTil95(v) ? 'true' : undefined}
                />
              ))}
            </div>
            {mangler > 0 && (antal > 1 || udfyldteRetter.length > 0) && ugyldigeRetter.length === 0 && (
              <p className="ark-warn" role="status">
                {ark.missing(mangler)}
              </p>
            )}
            {ugyldigeRetter.map((nr) => (
              <p key={nr} className="ark-warn" role="status">
                {ark.notMain(nr)}
              </p>
            ))}
            <p className="ark-micro">
              {ark.mainsHint}{' '}
              <a href="/menu#hovedretter" target="_blank" rel="noopener" className="text-link">
                {ark.mainsLink} <span className="sr-only">{ark.newTab}</span>
              </a>
            </p>
          </fieldset>
        )}

        {pakke && antalRetter === 0 && pakke.valg && (
          <div className="ark-field">
            <label htmlFor="ark-valg" className="ark-lbl">
              {pakke.valg}
            </label>
            <input
              id="ark-valg"
              className="ark-inp"
              value={tekstValg}
              onChange={(e) => setTekstValg(e.target.value)}
              autoComplete="off"
            />
          </div>
        )}

        {pakke && (
          <div className="ark-field">
            <label htmlFor="ark-oensker" className="ark-lbl">
              {ark.wishes}
            </label>
            <input
              id="ark-oensker"
              className="ark-inp"
              placeholder={ark.wishesPlaceholder}
              maxLength={120}
              autoComplete="off"
              value={oensker}
              onChange={(e) => setOensker(e.target.value)}
            />
            <p className="ark-micro">{ark.allergy}</p>
          </div>
        )}

        {pakke && (
          <div className="ark-field ark-antal">
            <span id="ark-antal-lbl" className="ark-lbl">
              {ark.count2}
            </span>
            <div className="ark-stepper" role="group" aria-labelledby="ark-antal-lbl">
              <button type="button" className="ark-step" aria-label={ark.less} disabled={antal <= 1} onClick={() => setAntal((n) => Math.max(1, n - 1))}>
                <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                  <path d="M2 7h10" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
              <output className="ark-antal-tal tabular-nums" aria-live="polite">
                {antal}
              </output>
              <button type="button" className="ark-step" aria-label={ark.more} disabled={antal >= MAX_ANTAL} onClick={() => setAntal((n) => Math.min(MAX_ANTAL, n + 1))}>
                <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                  <path d="M2 7h10M7 2v10" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <fieldset className="ark-field">
          <legend className="ark-lbl">{ark.extra}</legend>
          <ul className="ark-checks">
            {tilkoeb.map((t) => (
              <li key={t.id}>
                <label className="ark-check">
                  <input type="checkbox" className="sr-only" checked={valgte.includes(t.id)} onChange={() => skiftEkstra(t.id)} />
                  <span className="ark-box" aria-hidden="true">
                    <svg viewBox="0 0 14 14">
                      <path d="M2 7l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" />
                    </svg>
                  </span>
                  <span>{t.navn}</span>
                  <span className="ark-price tabular-nums">{formatKr(t.pris)}</span>
                </label>
              </li>
            ))}
          </ul>
          {!pakke && ekstra.some((t) => t.kunMedHovedret) && <p className="ark-micro">{ark.snackAlone}</p>}
        </fieldset>

        <div className="ark-field">
          <label htmlFor="ark-navn" className="ark-lbl">
            {ark.name}
          </label>
          <input
            ref={navnRef}
            id="ark-navn"
            className="ark-inp"
            placeholder={ark.namePlaceholder}
            autoComplete="given-name"
            required
            value={navn}
            onChange={(e) => setNavn(e.target.value)}
            aria-invalid={visFejl && navnMangler ? 'true' : undefined}
            aria-describedby={visFejl && navnMangler ? 'ark-navn-fejl' : undefined}
          />
          {visFejl && navnMangler && (
            <p id="ark-navn-fejl" className="ark-err" role="alert">
              {ark.nameError}
            </p>
          )}
        </div>

        <fieldset className="ark-field">
          <legend className="ark-lbl">{ark.pickup}</legend>
          {ingenHentetider ? (
            <p className="ark-warn" role="status">
              {ark.noPickup(HORISONT_DAGE / 7)}
            </p>
          ) : (
            <>
              <div className="ark-seg">
                {dage.map((d, i) => (
                  <label key={d.dato}>
                    <input type="radio" name="ark-dag" className="sr-only" checked={i === dagNr} onChange={() => setDagNr(i)} />
                    <span>{d.label}</span>
                  </label>
                ))}
              </div>
              <label htmlFor="ark-tid" className="sr-only">
                {ark.time}
              </label>
              <select
                ref={tidRef}
                id="ark-tid"
                className="ark-inp ark-tid"
                value={gyldigTid}
                onChange={(e) => setTid(e.target.value)}
                aria-invalid={visFejl && tidMangler ? 'true' : undefined}
                aria-describedby={visFejl && tidMangler ? 'ark-tid-fejl' : undefined}
              >
                <option value="">{ark.timePlaceholder}</option>
                {dag?.tider.map((t) => (
                  <option key={t} value={t}>
                    {`kl. ${t}`}
                  </option>
                ))}
              </select>
              {visFejl && tidMangler && (
                <p id="ark-tid-fejl" className="ark-err" role="alert">
                  {ark.timeError}
                </p>
              )}
            </>
          )}
          <p className="ark-micro">{ark.pickupNote}</p>
        </fieldset>

        <p className="ark-micro">{ark.micro}</p>
        {bestilling.smsModtages && !bestilling.smsHeleUgen && <p className="ark-micro">{ark.preorderMicro}</p>}
        {huskeseddel && <p className="ark-micro">{ark.memoHint}</p>}
      </div>

      <div className="ark-foot">
        {pakke && <p className="ark-sammenlign tabular-nums">{arkSammenligning(pakke, antal)}</p>}
        {total != null && (
          <p className="ark-total">
            <b>{ark.total}</b>
            <span className="ark-total-sum tabular-nums">{formatKr(total)}</span>
          </p>
        )}
        {!ringTilstand && !laeses.nu && (
          <p className="ark-notice" role="note">
            {ark.notReadYet(laeses.hvornaar)}
          </p>
        )}

        {computer && <p className="ark-micro ark-lead-lille">{ark.desktopLead}</p>}
        {miljoe.indbygget && !ringTilstand && <p className="ark-micro ark-lead-lille">{ark.inApp}</p>}

        {!huskeseddel && (
          <div className="ark-raekke">
            <button
              type="button"
              className="btn-line press ark-fold"
              aria-expanded={visTekst}
              aria-controls="ark-tekst-omraade"
              onClick={() => setVisTekst((v) => !v)}
            >
              {ark.viewOrder}
              <Chevron op={visTekst} />
            </button>
            {!ringTilstand && <KopiKnap kopi={kopi} onKopier={onKopier} />}
          </div>
        )}
        {kopiHint}
        <div id="ark-tekst-omraade" hidden={!visTekst && !huskeseddel}>
          <Tekstboks body={body} tekstRef={tekstRef} stor={huskeseddel} />
          {computer && (
            <a href={href} className="ark-ring text-link">
              {ark.desktopOpenApp}
            </a>
          )}
        </div>

        {ringTilstand ? (
          <a ref={ankerRef} href={`tel:${business.phoneHref}`} className="btn-fill press ark-send no-underline">
            {ark.memoCall}
          </a>
        ) : computer ? (
          <button ref={ankerRef} type="button" onClick={onComputer} className="btn-fill press ark-send">
            {ark.submitDesktop}
          </button>
        ) : (
          <a ref={ankerRef} href={href} onClick={onSend} className="btn-fill press ark-send no-underline">
            {ark.submit}
          </a>
        )}
        {!ringTilstand && ringLink}
      </div>
    </form>
  )
}

export function BestilProvider({ children }) {
  // null = lukket; ellers { pakke, id } (id giver et friskt ark hver gang).
  const [aaben, setAaben] = useState(null)
  const dialogRef = useRef(null)
  const ankerRef = useRef(null)
  const triggerRef = useRef(null)
  const lukTimer = useRef(0)
  const historikTrykket = useRef(false)

  const aabn = useCallback((pakke, trigger) => {
    triggerRef.current = trigger ?? null
    setAaben((s) => ({ pakke, id: (s?.id ?? 0) + 1 }))
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (aaben && dialog && !dialog.open) {
      dialog.showModal()
      // Tilbage-knappen (Android) lukker arket i stedet for at forlade siden.
      window.history.pushState({ bestilArk: true }, '')
      historikTrykket.current = true
    }
  }, [aaben])

  useEffect(() => () => window.clearTimeout(lukTimer.current), [])

  // Luk med glidning ned (--dur-overlay-out); uden glidning ved reduceret bevægelse.
  const luk = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open) return
    if (reducedMotion()) {
      dialog.close()
      return
    }
    dialog.setAttribute('data-lukker', '')
    window.clearTimeout(lukTimer.current)
    lukTimer.current = window.setTimeout(() => dialog.close(), 180)
  }, [])

  useEffect(() => {
    const onPopState = () => {
      // Tilbage er allerede sket: luk arket uden at gå tilbage en gang til.
      historikTrykket.current = false
      luk()
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [luk])

  const onClose = () => {
    if (historikTrykket.current) {
      // Lukket med Luk/Esc/baggrund: fjern det ekstra historikpunkt igen.
      historikTrykket.current = false
      window.history.back()
    }
    dialogRef.current?.removeAttribute('data-lukker')
    setAaben(null)
    const trigger = triggerRef.current
    triggerRef.current = null
    if (trigger?.isConnected) trigger.focus()
  }

  const kontekst = useMemo(() => ({ aabn }), [aabn])

  return (
    <BestilContext value={kontekst}>
      {children}
      <dialog
        ref={dialogRef}
        className="ark"
        aria-labelledby={aaben ? 'ark-titel' : undefined}
        onCancel={(event) => {
          event.preventDefault()
          luk()
        }}
        onClose={onClose}
        onClick={(event) => {
          // Tryk på baggrunden (selve dialogen, ikke panelet) lukker.
          if (event.target === event.currentTarget) luk()
        }}
      >
        {aaben && (
          <div className="ark-panel">
            <ArkIndhold key={aaben.id} pakke={aaben.pakke} onLuk={luk} ankerRef={ankerRef} />
          </div>
        )}
      </dialog>
    </BestilContext>
  )
}
