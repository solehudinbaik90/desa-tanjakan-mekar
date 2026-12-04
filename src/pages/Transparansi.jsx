import { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getTransparansi } from '../services/api'
import PageLayout from '../layout/PageLayout'

/** Transparansi anggaran: filter tahun & judul */
export default function Transparansi() {
  useDocumentTitle('Transparansi Anggaran')
  const t = getTransparansi()
  const [tahun, setTahun] = useState('')
  const [judul, setJudul] = useState('')
  const [shown, setShown] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    setShown({ tahun, judul })
  }

  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">Transparansi Anggaran</h1>
      </div>
      <form onSubmit={submit} className="card p-3 shadow-sm">
        <div className="form-row">
          <div className="form-group col-md-3">
            <label>Tahun</label>
            <select className="custom-select" value={tahun} onChange={(e) => setTahun(e.target.value)} required>
              <option value="">Pilih Tahun</option>
              {t.tahun.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>
          <div className="form-group col-md-9">
            <label>Judul</label>
            <select className="custom-select" value={judul} onChange={(e) => setJudul(e.target.value)} required>
              <option value="">Pilih Judul</option>
              {t.judul.map((j) => (
                <option key={j}>{j}</option>
              ))}
            </select>
          </div>
        </div>
        <button className="btn btn-primary btn-sm" type="submit">
          <i className="fas fa-search" /> Tampilkan
        </button>
      </form>
      {shown && (
        <div className="alert alert-light mt-3 shadow-sm">
          Data <b>{shown.judul}</b> tahun <b>{shown.tahun}</b> belum tersedia pada data contoh ini.
        </div>
      )}
    </PageLayout>
  )
}
