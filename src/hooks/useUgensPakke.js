import { foersteHentedag } from '../aabning'
import { standardPakke, ugensPakke } from '../data/pakker'
import { useNu } from './useNu'

/**
 * Ugens pakke for den første dag, gæsten kan hente på (lukkedage springes over,
 * se hours.closedDates); listens første pakke før hydrering. Fliserne står i
 * fast rækkefølge, så et skift flytter kun mærket "UGENS PAKKE".
 */
export function useUgensPakke() {
  const nu = useNu()
  return nu ? ugensPakke(foersteHentedag(nu)) : standardPakke
}
