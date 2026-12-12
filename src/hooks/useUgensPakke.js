import { danskTid } from '../aabning'
import { standardPakke, ugensPakke } from '../data/pakker'
import { useNu } from './useNu'

/** Ugens pakke efter dansk dato; listens første pakke før hydrering. */
export function useUgensPakke() {
  const nu = useNu()
  return nu ? ugensPakke(danskTid(nu).dato) : standardPakke
}
