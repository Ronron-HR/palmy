import { useSyncExternalStore } from 'react'

// "Nu" som helt minut siden 1970, eller null i den prerenderede HTML og under
// hydrering (så serverens og browserens første billede er ens). Opdateres
// selv, så "Åbner i dag kl. 16" bliver til "Åbent nu", mens siden står åben.
function subscribe(onChange) {
  const timer = setInterval(onChange, 30_000)
  document.addEventListener('visibilitychange', onChange)
  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', onChange)
  }
}
const getSnapshot = () => Math.floor(Date.now() / 60_000)
const getServerSnapshot = () => null

/** Date for det aktuelle minut, eller null før siden er hydreret. */
export function useNu() {
  const minut = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return minut == null ? null : new Date(minut * 60_000)
}
