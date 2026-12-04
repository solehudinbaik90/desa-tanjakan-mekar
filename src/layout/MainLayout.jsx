import { Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import useScrollToTop from '../hooks/useScrollToTop'
import Header from './Header'
import MobileNav from './MobileNav'
import SearchOverlay from './SearchOverlay'
import Footer from './Footer'
import GoTop from '../components/GoTop'
import ModalHost from '../components/ModalHost'
import AccessibilityMenu from '../components/AccessibilityMenu'

/** Kerangka utama semua halaman: header, menu mobile, pencarian, konten, footer */
export default function MainLayout() {
  const { dark } = useTheme()
  useScrollToTop()

  return (
    <div
      className={`options_layout_wrapper jl_clear_at jl_radius jl_none_box_styles jl_border_radiuss jl_en_day_night ${
        dark ? 'options_dark_skin' : ''
      }`}
    >
      <div className="options_layout_container full_layout_enable_front">
        <Header />
        <MobileNav />
        <SearchOverlay />
        <Outlet />
        <Footer />
      </div>
      <GoTop />
      <ModalHost />
      <AccessibilityMenu />
    </div>
  )
}
