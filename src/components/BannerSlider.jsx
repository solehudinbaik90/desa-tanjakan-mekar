import Slider from './Slider'
import { imgFallback } from '../services/utils'

/** Slider banner/iklan. Tautan internal (tanpa http) memakai react-router via <a> biasa dikonversi */
export default function BannerSlider({ banners, className = '' }) {
  const toHref = (h = '') => {
    if (/^https?:/.test(h)) return { href: h, ext: true }
    const clean = '/' + h.replace(/\/?index\.html$/, '').replace(/^\//, '')
    return { href: clean, ext: false }
  }
  return (
    <div className={`jl-w-slider jl_full_feature_w ${className}`}>
      <Slider items={1} autoplaySpeed={7000} arrows>
        {banners.map((b, i) => {
          const { href, ext } = toHref(b.href)
          return (
            <div className="item-slide jl_radus_e" key={i}>
              <div className="slide-inner">
                <a href={href} target={ext ? '_blank' : undefined} rel={ext ? 'noreferrer' : undefined} title={b.title}>
                  <img
                    src={b.img}
                    alt={b.title}
                    title={b.title}
                    style={{ width: '100%', height: 'auto' }}
                    className="img-fluid position-relative rounded"
                    onError={imgFallback}
                  />
                </a>
              </div>
            </div>
          )
        })}
      </Slider>
    </div>
  )
}
