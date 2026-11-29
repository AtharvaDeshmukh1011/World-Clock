import { createContext, useContext } from 'react'

const TimeContext = createContext(new Date())

// Provides one shared `Date` to every clock so all faces tick in sync.
export function TimeProvider({ now, children }) {
  return <TimeContext.Provider value={now}>{children}</TimeContext.Provider>
}

export function useTime() {
  return useContext(TimeContext)
}
