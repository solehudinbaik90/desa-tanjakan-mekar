import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mainMenu, site } from '../data'
import { useUI } from '../context/UIContext'

function MobileItems({ items, close }) {
  const [open, setOpen] = useState({})
  return items.map((m) => {
    const has = !!m.children
    const isOpen = !!open[m.label]
    return (
      <li className={`menu-item ${has ? 'menu-item-has-children' : ''}`} key={m.label}>
        {m.to ? (
          <Link to={m.to} onClick={close}>
            {m.icon && <i className={m.icon} style={m.icon.includes('home') || m.icon.includes('mdi') ? undefined : { fontSize: 'small' }} />}
            {m.label}
            {!m.icon?.includes('fa-') || m.icon === 'fas fa-home' ? <span className="border-menu" /> : null}
            {has && (
              <span className="arrow_down">
                <i className={isOpen ? 'jli-up-chevron' : 'jli-down-chevron'} />
              </span>
            )}
          </Link>
        ) : (
          <a
            href="#submenu"
            onClick={(e) => {
              e.preventDefault()
              setOpen((o) => ({ ...o, [m.label]: !o[m.label] }))
            }}
          >
            {m.icon && <i className={m.icon} style={{ fontSize: 'small' }} />} {m.label}
            {!m.icon && <span className="border-menu" />}
            <span className="arrow_down">
              <i className={isOpen ? 'jli-up-chevron' : 'jli-down-chevron'} />
            </span>
          </a>
        )}
        {has && (
          <ul className={`sub-menu ${isOpen ? 'menu-active-class' : ''}`}>
            <MobileItems items={m.children} close={close} />
          </ul>
        )}
      </li>
    )
  })
}

/** Menu samping untuk mobile (#content_nav) + overlay gelap */
export default function MobileNav() {
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useUI()
  return (
    <>
      <div id="content_nav" className={`jl_mobile_nav_wrapper ${mobileNavOpen ? 'jl_mobile_nav_open' : ''}`}>
        <div id="nav" className="jl_mobile_nav_inner">
          <div className="menu_mobile_icons mobile_close_icons closed_menu" onClick={toggleMobileNav}>
            <span className="jl_close_wapper">
              <span className="jl_close_1" />
              <span className="jl_close_2" />
            </span>
          </div>
          <ul id="mobile_menu_slide" className="menu_moble_slide">
            <MobileItems items={mainMenu} close={closeMobileNav} />
          </ul>
          <div id="sprasa_about_us_widget-3" className="widget jellywp_about_us_widget">
            <div className="widget_jl_wrapper about_widget_content">
              <div className="jellywp_about_us_widget_wrapper">
                <div className="social_icons_widget">
                  <ul className="social-icons-list-widget icons_about_widget_display">
                    {site.social.map((s) => (
                      <li key={s.key}>
                        <a href={s.url} className={s.key} target="_blank" rel="noreferrer">
                          <i className={s.icon} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`mobile_menu_overlay ${mobileNavOpen ? 'mobile_menu_active' : ''}`} onClick={toggleMobileNav} />
    </>
  )
}
