import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'

const UIContext = createContext(null)

/** State UI global: menu mobile, kotak pencarian, dan modal detail */
export function UIProvider({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [modal, setModal] = useState(null) // { type, data }
  const { pathname } = useLocation()

  // tutup overlay setiap pindah halaman
  useEffect(() => {
    setMobileNavOpen(false)
    setSearchOpen(false)
    setModal(null)
  }, [pathname])

  // kunci scroll body saat menu/pencarian/modal terbuka
  useEffect(() => {
    const lock = mobileNavOpen || searchOpen
    document.body.classList.toggle('active_mobile_nav_class', lock)
    document.body.classList.toggle('modal-open', !!modal)
  }, [mobileNavOpen, searchOpen, modal])

  const openModal = useCallback((type, data) => setModal({ type, data }), [])
  const closeModal = useCallback(() => setModal(null), [])

  const value = useMemo(
    () => ({
      mobileNavOpen,
      toggleMobileNav: () => setMobileNavOpen((v) => !v),
      closeMobileNav: () => setMobileNavOpen(false),
      searchOpen,
      toggleSearch: () => setSearchOpen((v) => !v),
      closeSearch: () => setSearchOpen(false),
      modal,
      openModal,
      closeModal,
    }),
    [mobileNavOpen, searchOpen, modal, openModal, closeModal],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
