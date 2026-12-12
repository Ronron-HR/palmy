import { createContext, useContext } from 'react'

// Bestil-arket (BestilArk.jsx) stilles til rådighed for alle sms-links via
// denne kontekst. Uden provider (fx prerender, print) er værdien null, og
// sms-linkene virker som almindelige sms:-links.
export const BestilContext = createContext(null)

export const useBestil = () => useContext(BestilContext)
