import { useEffect, useState } from 'react'

/** Mengembalikan posisi scrollY saat ini (dengan requestAnimationFrame) */
export default function useScrollPosition() {
  const [y, setY] = useState(typeof window !== 'undefined' ? window.scrollY : 0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setY(window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return y
}
