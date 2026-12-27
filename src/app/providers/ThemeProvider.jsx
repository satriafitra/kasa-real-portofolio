import { useLayoutEffect, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ThemeContext } from '@/hooks/useTheme'

const STORAGE_KEY = 'kasa-theme' // also read by the inline script in index.html
const THEME_COLOR = { dark: '#212121', light: '#F4F4F4' }

function readPreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

function savePreference(preference) {
  try {
    if (preference === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, preference)
  } catch {
    // Storage is blocked. The choice still applies until the page is closed.
  }
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(readPreference)
  const system = useMediaQuery('(prefers-color-scheme: light)') ? 'light' : 'dark'
  const theme = preference === 'system' ? system : preference

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = THEME_COLOR[theme]
  }, [theme])

  // Start with the opposite of the system theme, so the first click always changes something.
  const order = ['system', system === 'dark' ? 'light' : 'dark', system]
  const next = order[(order.indexOf(preference) + 1) % order.length]

  const cycle = () => {
    setPreference(next)
    savePreference(next)
  }

  return <ThemeContext value={{ preference, next, cycle }}>{children}</ThemeContext>
}
