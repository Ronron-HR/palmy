// Automatisk, uendelig vandret rulning af billedrullen (BilledRulle.jsx).
//
// Løkken kører kun, når den faktisk skal: rullen er synlig, ikke pauset, ikke
// berørt for nylig, ingen mus over, intet fokus i den og fanen er synlig. Ellers
// står der ingen requestAnimationFrame i kø. Layout måles kun, når størrelsen
// ændrer sig — aldrig pr. frame — så løkken ikke tvinger style-genberegning
// oven på siden øvrige animationer.
//
// Listen er fordoblet: når positionen når den første kopis bredde (`loopWidth`),
// trækkes den fra, og rullen står visuelt præcis samme sted.

const MAX_FRAME_SECONDS = 0.064 // en tabt frame må ikke give et hop

export function createAutoScroller({ rail, first, clone, speed, resumeAfterMs }) {
  let frame = 0
  let lastTime = 0
  let position = 0
  let loopWidth = 0
  let paused = false
  let hovered = false
  let focused = false
  let inView = false
  let idleAt = 0 // tidligste tidspunkt, hvor løkken må køre igen efter berøring
  let resumeTimer = 0
  let destroyed = false

  const canRun = () =>
    !paused && inView && !hovered && !focused && !document.hidden && performance.now() >= idleAt

  const tick = (now) => {
    if (!canRun()) {
      frame = 0
      return
    }
    frame = requestAnimationFrame(tick)
    const seconds = Math.min(Math.max(now - lastTime, 0) / 1000, MAX_FRAME_SECONDS)
    lastTime = now
    position += speed * seconds
    if (position >= loopWidth) position -= loopWidth
    rail.scrollLeft = position
  }

  const start = () => {
    if (destroyed || frame || loopWidth <= 0 || !canRun()) return
    position = rail.scrollLeft // brugeren kan have swipet siden sidst
    lastTime = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const measure = () => {
    const width = clone.offsetLeft - first.offsetLeft
    loopWidth = Number.isFinite(width) && width > 0 ? width : 0
    start()
  }

  // Berøring, hjul, tastatur og pilknapper sætter rullen på pause en stund.
  const touch = () => {
    idleAt = performance.now() + resumeAfterMs
    clearTimeout(resumeTimer)
    resumeTimer = setTimeout(start, resumeAfterMs + 16)
  }

  const onEnter = () => {
    hovered = true
  }
  const onLeave = () => {
    hovered = false
    start()
  }
  const onFocusIn = () => {
    focused = true
  }
  const onFocusOut = () => {
    focused = false
    start()
  }

  const intersection = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    start()
  })
  const resize = new ResizeObserver(measure)
  intersection.observe(rail)
  resize.observe(rail)
  measure()
  document.fonts?.ready.then(measure)

  const touchEvents = ['pointerdown', 'touchstart', 'wheel', 'keydown']
  for (const name of touchEvents) rail.addEventListener(name, touch, { passive: true })
  rail.addEventListener('mouseenter', onEnter)
  rail.addEventListener('mouseleave', onLeave)
  rail.addEventListener('focusin', onFocusIn)
  rail.addEventListener('focusout', onFocusOut)
  document.addEventListener('visibilitychange', start)

  return {
    touch,
    setPaused(value) {
      paused = value
      start()
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(frame)
      clearTimeout(resumeTimer)
      intersection.disconnect()
      resize.disconnect()
      for (const name of touchEvents) rail.removeEventListener(name, touch)
      rail.removeEventListener('mouseenter', onEnter)
      rail.removeEventListener('mouseleave', onLeave)
      rail.removeEventListener('focusin', onFocusIn)
      rail.removeEventListener('focusout', onFocusOut)
      document.removeEventListener('visibilitychange', start)
    },
  }
}
