import SectionTitle from './SectionTitle'
import { useUI } from '../context/UIContext'
import { getAgenda } from '../services/api'

/**
 * Daftar agenda terbaru. detailed=true menampilkan ikon, tempat dan tanggal
 * (versi beranda); false hanya judul (versi sidebar halaman).
 */
export default function AgendaWidget({ limit = 5, detailed = false }) {
  const { openModal } = useUI()
  const list = getAgenda().slice(0, limit)

  return (
    <>
      <SectionTitle title="Agenda" to="/agenda" className="text-uppercase" />
      {list.map((a) => (
        <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }} key={a.id}>
          <div className="card-body p-1">
            {detailed ? (
              <div className="row align-items-center">
                <div className="col-3 p-0  pl-3">
                  <a className="pointer" onClick={() => openModal('agenda', a)}>
                    <img className="rounded" src="/img/informasi/agenda/agenda128.png" alt="agenda" style={{ width: 75, height: 'auto' }} />
                  </a>
                </div>
                <div className="col-9">
                  <h3 className="title-card">
                    <a className="pointer" onClick={() => openModal('agenda', a)} tabIndex={-1}>
                      {a.title}
                    </a>
                  </h3>
                  <span className="jl_post_meta">
                    <span className="text-primary">{a.tempat}</span>
                    <span> | </span>
                    <span className="post-date" style={{ color: '#647277' }}>
                      {a.dari} - {a.sampai}
                    </span>
                  </span>
                </div>
              </div>
            ) : (
              <h3 className="title-card">
                <a className="pointer" onClick={() => openModal('agenda', a)} tabIndex={-1}>
                  {a.title}
                </a>
              </h3>
            )}
          </div>
        </div>
      ))}
    </>
  )
}
