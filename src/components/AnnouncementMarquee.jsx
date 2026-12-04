import { useState } from 'react'
import { getPengumuman } from '../services/api'
import { useUI } from '../context/UIContext'

/** Teks berjalan "Pengumuman" (menggantikan <marquee>); berhenti saat mouse di atasnya */
export default function AnnouncementMarquee() {
  const { openModal } = useUI()
  const [paused, setPaused] = useState(false)
  const list = getPengumuman()

  return (
    <div id="pengumuman" className="pengumuman">
      <div className="info-dinas-header ">
        <span className="re-info">
          Pengumuman <i className="fas fa-bullhorn text-light" />
        </span>
      </div>
      <div className="dinas-info col-md-12">
        <div className="item ann-marquee" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="ann-marquee__track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
            {[0, 1].map((dup) => (
              <span key={dup} className="ann-marquee__group" aria-hidden={dup === 1}>
                {list.map((p) => (
                  <span key={`${dup}-${p.id}`}>
                    <span style={{ color: '#f5f5f5', background: 'orange', padding: '3px 5px' }}>{p.date}</span>{' '}
                    <span className="pointer" onClick={() => openModal('pengumuman', p)}>
                      {p.title}
                    </span>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
