import { useEffect, useState } from 'react'

/**
 * useState that persists its value as JSON in localStorage under `key`.
 * Falls back to `initialValue` if storage is empty, unavailable, or corrupt.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  // Write on every change; the stored values are small, so this is cheap.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage unavailable (e.g. private mode quota) — fail silently.
    }
  }, [key, value])

  // Same shape as useState, so it can be swapped in directly.
  return [value, setValue]
}
