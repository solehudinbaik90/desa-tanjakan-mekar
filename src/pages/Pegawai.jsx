import { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getPegawai } from '../services/api'
import { useUI } from '../context/UIContext'
import { imgFallback } from '../services/utils'
import PageLayout from '../layout/PageLayout'
import Pagination from '../components/Pagination'

const PER_PAGE = 6

/** Data pegawai: kartu testimoni 3 kolom + paginasi */
export default function Pegawai() {
  useDocumentTitle('Data Pegawai')
  const { openModal } = useUI()
  const [page, setPage] = useState(1)
  const all = getPegawai()
  const pages = Math.ceil(all.length / PER_PAGE)
  const list = all.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <PageLayout wide sections={['kategori']}>
      <div className="section-title">
        <h1 className="d-flex justify-content-between">
          <a className="text-uppercase">Data Pegawai</a>
          <span className="pr-2" style={{ fontSize: 14, paddingTop: 2 }} />
        </h1>
      </div>
      <div className="row mb-4">
        <div className="col-md-12 col-12">
          <div className="row text-center">
            {list.map((p) => (
              <div className="col-md-4 mb-3 mb-md-3" key={p.id}>
                <div className="card testimonial-card shadow-lg" style={{ borderStyle: 'solid' }}>
                  <div className="card-up gradient-custom-2" />
                  <div className="avatar mx-auto bg-white">
                    <img className="rounded-circle img-fluid" src={p.foto} alt={p.nama} style={{ width: 180 }} onError={imgFallback} />
                  </div>
                  <div className="card-body">
                    <strong>
                      <a style={{ fontSize: 16 }}>{p.nama}</a>
                    </strong>
                    <p className="mb-2 pb-1" style={{ color: '#2b2a2a' }}>
                      {p.jabatan || ' '}
                    </p>
                    <hr />
                    <center>
                      <button className="bg-success text-center" type="button" onClick={() => openModal('pegawai', p)}>
                        {' '}
                        <i className="fas fa-chalkboard-teacher" /> Lihat Detail{' '}
                      </button>
                    </center>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Pagination page={page} pages={pages} onChange={setPage} />
    </PageLayout>
  )
}
