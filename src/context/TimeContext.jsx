import { createContext, useContext } from 'react'

// The default value is only used if a component renders outside TimeProvider.
const TimeContext = createContext(new Date())

// Provides one shared `Date` to every clock so all faces tick in sync.
export function TimeProvider({ now, children }) {
  return <TimeContext.Provider value={now}>{children}</TimeContext.Provider>
}

export function useTime() {
  return useContext(TimeContext)
}
