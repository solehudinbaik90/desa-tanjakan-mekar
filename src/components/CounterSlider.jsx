import Slider from './Slider'
import { formatAngka } from '../services/utils'

/** Kartu statistik (jumlah sekolah, dll.) dengan angka yang dihitung naik */
import { useEffect, useRef, useState } from 'react'

function CountUp({ value, duration = 1200 }) {
  const target = Number(String(value).replace(/\D/g, '')) || 0
  const [n, setN] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    let raf
    let started = false
    const run = () => {
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true
          run()
        }
      },
      { threshold: 0.3 },
    )
    if (ref.current) io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])

  return <span ref={ref}>{formatAngka(n).replace(/\./g, '')}</span>
}

export default function CounterSlider({ counters }) {
  return (
    <div className="jl-w-slider jl_full_feature_w mb-1">
      <Slider items={4} xs={2} sm={2} md={4} lg={4} xl={4} autoplaySpeed={7000}>
        {counters.map((c) => (
          <div className="item-slide" style={{ marginTop: 60 }} key={c.label}>
            <div className="container">
              <div className="card card-profile" style={{ borderColor: c.color }}>
                <div className="card-body p-1">
                  <div className="profile-image-wrapper">
                    <div className="profile-image no-border shadow-none">
                      <div className="avatars" style={{ color: c.color }}>
                        <i className={`${c.icon} `} />
                      </div>
                    </div>
                  </div>
                  <h3 className="title-cardx" style={{ paddingTop: 20 }}>
                    <a href="#counter" tabIndex={-1} onClick={(e) => e.preventDefault()}>
                      <CountUp value={c.value} />
                    </a>
                  </h3>
                  <div className="font-small">
                    <span className="text-muted">{c.label}</span>
                  </div>
                  <a href="#sumber" onClick={(e) => e.preventDefault()}>
                    <span className="badge badge-light-primary profile-badge" title="Sumber Data">
                      {c.source} <i className="fas fa-arrow-right" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
