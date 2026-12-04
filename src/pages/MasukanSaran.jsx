import { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useForm from '../hooks/useForm'
import { getMasukan, submitMasukan } from '../services/api'
import PageLayout from '../layout/PageLayout'

const JENIS = ['Pengaduan', 'Aspirasi', 'Permintaan Informasi']

export default function MasukanSaran() {
  useDocumentTitle('Masukan Saran')
  const { values, errors, onChange, validate, reset } = useForm(
    { nama: '', email: '', no_hpusr: '', jenis: '', isi_kritik: '' },
    { nama: 'Nama wajib diisi', jenis: 'Pilih topik', isi_kritik: 'Pesan wajib diisi' },
  )
  const [sent, setSent] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    await submitMasukan({ nama: values.nama, jenis: values.jenis, pesan: values.isi_kritik })
    setSent(true)
    reset()
  }

  const err = (k) => errors[k] && <small className="text-danger">{errors[k]}</small>

  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">Masukan Saran</h1>
      </div>
      <div className="blog-comments">
        {getMasukan().map((m, i) => (
          <div className="alert alert-light shadow-sm p-2 mb-2" key={i}>
            <div className="comment-box">
              <b className="author">{m.nama}</b>{' '}
              <span className="badge badge-primary">{m.jenis}</span>
              <div className="date text-muted" style={{ fontSize: 12 }}>
                {m.date}
              </div>
              <p className="mb-1">{m.pesan}</p>
              {m.balasan && (
                <div className="alert alert-success p-2 mb-0">
                  <b>Balasan Admin</b>
                  <span className="text-muted" style={{ fontSize: 12 }}>
                    {' '}
                    - {m.tglBalasan}
                  </span>
                  <p className="mb-0">{m.balasan}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="section-title">
        <h1 className="text-uppercase">Kirim Masukan</h1>
      </div>
      {sent && (
        <div className="alert alert-success">Terima kasih. Pesan Anda akan ditampilkan setelah dimoderasi.</div>
      )}
      <form className="card p-3 shadow-sm" onSubmit={submit}>
        <div className="form-row">
          <div className="form-group col-md-6">
            <label>Nama</label>
            <input className="form-control" name="nama" value={values.nama} onChange={onChange} />
            {err('nama')}
          </div>
          <div className="form-group col-md-6">
            <label>Email</label>
            <input className="form-control" type="email" name="email" value={values.email} onChange={onChange} />
          </div>
          <div className="form-group col-md-6">
            <label>No HP</label>
            <input className="form-control" name="no_hpusr" value={values.no_hpusr} onChange={onChange} />
          </div>
          <div className="form-group col-md-6">
            <label>Topik</label>
            <select className="custom-select" name="jenis" value={values.jenis} onChange={onChange}>
              <option value="">-- Pilih Topik --</option>
              {JENIS.map((j) => (
                <option key={j}>{j}</option>
              ))}
            </select>
            {err('jenis')}
          </div>
        </div>
        <div className="form-group">
          <label>Pesan</label>
          <textarea className="form-control" rows="4" name="isi_kritik" value={values.isi_kritik} onChange={onChange} />
          {err('isi_kritik')}
        </div>
        <small className="text-muted mb-2">Seluruh pesan yang masuk akan dimoderasi terlebih dahulu sebelum ditampilkan.</small>
        <div>
          <button className="btn btn-primary" type="submit">
            Kirim
          </button>
        </div>
      </form>
    </PageLayout>
  )
}
