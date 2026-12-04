import { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useForm from '../hooks/useForm'
import { getBidang, submitBukuTamu } from '../services/api'
import PageLayout from '../layout/PageLayout'

export default function BukuTamu() {
  useDocumentTitle('Buku Tamu')
  const { values, errors, onChange, validate, reset } = useForm(
    { nama: '', instansi: '', telp: '', bidang_id: '', keperluan: '' },
    { nama: 'Nama wajib diisi', instansi: 'Instansi wajib diisi', bidang_id: 'Pilih bidang', keperluan: 'Keperluan wajib diisi' },
  )
  const [sent, setSent] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    await submitBukuTamu(values)
    setSent(true)
    reset()
  }

  const err = (k) => errors[k] && <small className="text-danger">{errors[k]}</small>

  return (
    <PageLayout sections={['infografis']}>
      <div className="section-title">
        <h1 className="text-uppercase">Buku Tamu</h1>
      </div>
      {sent && <div className="alert alert-success">Terima kasih, kunjungan Anda telah tercatat.</div>}
      <form className="card p-3 shadow-sm" onSubmit={submit}>
        <div className="form-row">
          <div className="form-group col-md-6">
            <label>Nama</label>
            <input className="form-control" name="nama" value={values.nama} onChange={onChange} />
            {err('nama')}
          </div>
          <div className="form-group col-md-6">
            <label>Instansi</label>
            <input className="form-control" name="instansi" value={values.instansi} onChange={onChange} />
            {err('instansi')}
          </div>
          <div className="form-group col-md-6">
            <label>No Telp</label>
            <input className="form-control" name="telp" value={values.telp} onChange={onChange} />
          </div>
          <div className="form-group col-md-6">
            <label>Bidang yang Dituju</label>
            <select className="custom-select" name="bidang_id" value={values.bidang_id} onChange={onChange}>
              <option value="">Pilih Bidang</option>
              {getBidang().map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
            {err('bidang_id')}
          </div>
        </div>
        <div className="form-group">
          <label>Keperluan</label>
          <textarea className="form-control" rows="4" name="keperluan" value={values.keperluan} onChange={onChange} />
          {err('keperluan')}
        </div>
        <div>
          <button className="btn btn-primary" type="submit">
            Simpan
          </button>
        </div>
      </form>
    </PageLayout>
  )
}
