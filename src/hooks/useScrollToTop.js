import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Gulir ke atas setiap kali halaman (route) berganti */
export default function useScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}
