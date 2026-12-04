import { createContext, useContext, useEffect, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const ThemeContext = createContext(null)

/** Mode siang/malam (kunci localStorage sama dengan situs asli: 'dark-mode') */
export function ThemeProvider({ children }) {
  const [dark, setDark] = useLocalStorage('dark-mode', false)

  useEffect(() => {
    document.body.classList.toggle('wp-night-mode-on', !!dark)
  }, [dark])

  const value = useMemo(() => ({ dark: !!dark, setDark, toggle: () => setDark((d) => !d) }), [dark, setDark])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
