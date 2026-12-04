import { Link } from 'react-router-dom'
import { site } from '../data'
import { getHome } from '../services/api'

export default function Footer() {
  const home = getHome()
  return (
    <footer id="footer-container" className="jl_footer_act enable_footer_columns_dark">
      <div className="footer-columns p-1">
        <div className="container">
          <div className="row justify-content-between align-items-center text-center">
            <div className="col-md-6 pt-2">
              <img src={site.logo} alt="" width="300" />
              <hr />
              <span className="text-light">{site.description}</span>
            </div>
            <div className="col-md-6 pt-2">
              <br />
              <h4 className="text-white mt-2">Kontak Kami</h4>
              <span dangerouslySetInnerHTML={{ __html: home.contactHtml }} />
              <div className="p-0 mt-2">
                <div id="sprasa_about_us_widget-4" className="widget jellywp_about_us_widget">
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
          </div>
        </div>
      </div>
      <div className="footer-bottom enable_footer_copyright_dark">
        <div className="container">
          <div className="row bottom_footer_menu_text">
            <div className="col-md-12">
              <div className="jl_ft_w">
                <center>
                  <p style={{ color: '#fff', textIndent: '0%', marginBottom: 1 }}>
                    {site.footerLinks.map((l) => (
                      <Link key={l.to} className="text-light mb-1" to={l.to} style={{ fontSize: 14 }}>
                        {l.label} |{' '}
                      </Link>
                    ))}
                    <a style={{ fontSize: 14, color: '#fff' }}> {site.copyright} </a>
                    <br />
                    <span style={{ fontSize: 14, color: '#fff' }}>
                      {' '}
                      Dikembangkan Oleh{' '}
                      <a href={site.developer.url} target="_blank" rel="noreferrer">
                        {' '}
                        {site.developer.name}{' '}
                      </a>
                    </span>
                    &nbsp;|{' '}
                    <a className="pb-0" style={{ fontSize: 14, color: '#fff', paddingBottom: 0 }}>
                      Online {site.online} Orang
                    </a>
                  </p>
                </center>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
