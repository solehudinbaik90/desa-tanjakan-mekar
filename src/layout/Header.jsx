import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { mainMenu, quickMenu, site } from '../data'
import { getHome } from '../services/api'
import { useUI } from '../context/UIContext'
import BannerSlider from '../components/BannerSlider'
import DayNightToggle from './DayNightToggle'

/** Hook sticky: true saat posisi scroll melewati posisi awal elemen */
function useSticky(ref, enabled = true) {
  const [sticky, setSticky] = useState(false)
  const [height, setHeight] = useState(0)
  useEffect(() => {
    if (!enabled) return undefined
    let top = null
    const measure = () => {
      if (ref.current && !sticky) top = ref.current.getBoundingClientRect().top + window.scrollY
    }
    const onScroll = () => {
      if (top === null) measure()
      const s = window.scrollY > (top ?? 0)
      setSticky(s)
      if (s && ref.current) setHeight(ref.current.offsetHeight)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled])
  return { sticky, height }
}

function isActive(item, pathname) {
  if (item.to) return item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(item.to + '/')
  return (item.children || []).some((c) => isActive(c, pathname))
}

function MenuItems({ items, pathname }) {
  return items.map((m) => {
    const hasChildren = !!m.children
    const active = isActive(m, pathname)
    const cls = `menu-item ${hasChildren ? 'menu-item-has-children' : ''} ${active ? 'current-menu-item current_page_item' : ''}`
    const top = !m.icon || m.icon === 'fas fa-home' || m.icon === 'mdi mdi-book-open-page-variant'
    const inner = (
      <>
        {m.icon && <i className={m.icon} style={top ? undefined : { fontSize: 'small' }} />}
        {!top && m.icon ? ' ' : ''}
        {m.label}
        {top && <span className="border-menu" />}
      </>
    )
    return (
      <li className={cls} key={m.label}>
        {m.to ? (
          <NavLink to={m.to} end={m.to === '/'}>
            {inner}
          </NavLink>
        ) : (
          <a href="#menu" onClick={(e) => e.preventDefault()}>
            {inner}
          </a>
        )}
        {hasChildren && (
          <ul className="sub-menu">
            <MenuItems items={m.children} pathname={pathname} />
          </ul>
        )}
      </li>
    )
  })
}

export default function Header() {
  const { pathname } = useLocation()
  const { toggleMobileNav, toggleSearch } = useUI()
  const menuRef = useRef(null)
  const quickRef = useRef(null)
  const desk = useSticky(menuRef)
  const mob = useSticky(quickRef)
  const banners = getHome().headerBanners
  const blank = desk.sticky ? desk.height : mob.sticky ? mob.height : 0

  return (
    <header className="header-wraper jl_header_magazine_style two_header_top_style header_layout_style3_custom jl_cus_top_share">
      <div className="header_top_bar_wrapper">
        <div className="container">
          <div className="row">
            <div className="logo_small_wrapper col-md-4 col-sm-12 col-xs-12 mt-3 d-flex align-items-center">
              <Link className="logo-mod-a text-center" to="/">
                <img className="jl_logo_n logo_mod" src={site.logo} alt={site.alt} />
              </Link>
              <div className="d-block d-sm-none search_header_menu jl_nav_mobile">
                <div className="menu_mobile_icons" onClick={toggleMobileNav}>
                  <div className="jlm_w">
                    <span className="jlma" />
                    <span className="jlmb" />
                    <span className="jlmc" />
                  </div>
                </div>
                <div className="search_header_wrapper search_form_menu_personal_click" onClick={toggleSearch}>
                  <i className="jli-search" />
                </div>
                <DayNightToggle />
              </div>
            </div>
            <div className="col-md-8 col-sm-12 col-xs-12 mt-3 mb-3 text-center">
              <BannerSlider banners={banners} />
            </div>
          </div>
        </div>
      </div>

      {/* Menu utama (desktop) */}
      <div className="jl_blank_nav" style={{ height: blank }} />
      <div
        id="menu_wrapper"
        ref={menuRef}
        className={`menu_wrapper jl_menu_sticky jl_stick d-none d-md-block ${desk.sticky ? 'jl_sticky' : ''}`}
      >
        <div className="container">
          <div className="main_menu ">
            <div className="menu-primary-container navigation_wrapper">
              <div className="d-flex justify-content-between">
                <ul id="mainmenu" className="jl_main_menu">
                  <MenuItems items={mainMenu} pathname={pathname} />
                </ul>
                <ul>
                  <li>
                    <div className="search_header_wrapper search_form_menu_personal_click" onClick={toggleSearch}>
                      <i className="jli-search text-white" />
                    </div>
                  </li>
                  <li>
                    <DayNightToggle />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu geser horizontal (mobile) */}
      <div ref={quickRef} className={`d-block d-sm-none scrollmenu jl_menu_sticky jl_stick ${mob.sticky ? 'jl_sticky' : ''}`}>
        <div className="menu-primary-container navigation_wrapper">
          <ul className="jl_main_menu">
            {quickMenu.map((m) => (
              <li className={`menu-item ${pathname === m.to ? 'current-menu-item current_page_item' : ''}`} key={m.to}>
                <Link to={m.to}>
                  {m.label}
                  <span className="border-menu" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
