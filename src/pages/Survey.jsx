import { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useForm from '../hooks/useForm'
import { getSurvey, submitSurvey } from '../services/api'
import PageLayout from '../layout/PageLayout'

/** Survei kepuasan layanan: data responden + 9 pertanyaan pilihan */
export default function Survey() {
  useDocumentTitle('Survei')
  const sv = getSurvey()
  const { values, errors, onChange, validate, reset } = useForm(
    { nama: '', usia: '', jk: '', nohp: '', id_pendidikan: '', id_pekerjaan: '' },
    { nama: 'Nama wajib diisi', jk: 'Pilih jenis kelamin', id_pendidikan: 'Pilih pendidikan', id_pekerjaan: 'Pilih pekerjaan' },
  )
  const [answers, setAnswers] = useState({})
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const okForm = validate()
    const missing = sv.questions.findIndex((_, i) => !answers[i])
    if (!okForm) return setStatus('Lengkapi data responden terlebih dahulu.')
    if (missing >= 0) return setStatus(`Pertanyaan nomor ${missing + 1} belum dijawab.`)
    setSending(true)
    await submitSurvey({ responden: values, jawaban: answers })
    setSending(false)
    setStatus('ok')
    reset()
    setAnswers({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const field = (name, label, cls, props = {}) => (
    <div className={`form-group ${cls}`}>
      <label className="mt-2">{label}</label>
      <input className="form-control" name={name} value={values[name]} onChange={onChange} {...props} />
      {errors[name] && <small className="text-danger">{errors[name]}</small>}
    </div>
  )

  const select = (name, label, cls, opts, ph) => (
    <div className={`form-group ${cls}`}>
      <label className="mt-2">{label}</label>
      <select className="custom-select pointer" name={name} value={values[name]} onChange={onChange}>
        <option value="">{ph}</option>
        {opts.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {errors[name] && <small className="text-danger">{errors[name]}</small>}
    </div>
  )

  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="text-uppercase">Lembar Kuesioner</h1>
      </div>
      <div className="card p-3 shadow-sm">
        {status === 'ok' && <div className="alert alert-success">Terima kasih, survei Anda telah kami terima.</div>}
        {status && status !== 'ok' && <div className="alert alert-danger">{status}</div>}
        <form onSubmit={submit}>
          <div className="form-row">
            {field('nama', 'Nama', 'col-md-6 col-12')}
            {field('usia', 'Usia', 'col-md-3 col-6', { type: 'number', min: 1 })}
            {select('jk', 'Jenis Kelamin', 'col-md-3 col-6', [{ value: 'L', label: 'Laki-Laki' }, { value: 'P', label: 'Perempuan' }], 'Pilih Jenis Kelamin')}
            {field('nohp', 'No HP', 'col-md-3 col-12', { type: 'tel' })}
            {select('id_pendidikan', 'Pendidikan', 'col-md-6 col-12', sv.pendidikan, 'Pilih Pendidikan')}
            {select('id_pekerjaan', 'Pekerjaan', 'col-md-6 col-12', sv.pekerjaan, 'Pilih Pekerjaan')}
          </div>
          <hr />
          <div className="text-left">
            {sv.questions.map((q, i) => (
              <div key={i} className="mb-3">
                <b>
                  {i + 1}. {q.q}
                </b>
                <hr />
                {q.options.map((o) => (
                  <div key={o.value}>
                    <label className="pointer">
                      <input
                        type="radio"
                        name={`q${i}`}
                        checked={answers[i] === o.value}
                        onChange={() => setAnswers((a) => ({ ...a, [i]: o.value }))}
                      />{' '}
                      <a className="pointer">{o.label}</a>
                    </label>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? 'Mengirim...' : 'Kirim Survei'}
          </button>
        </form>
      </div>
    </PageLayout>
  )
}
