import { useState } from 'react'
import { getHome, getPollResults, hasVoted, votePoll } from '../services/api'
import SectionTitle from './SectionTitle'

/** Jajak Pendapat: pilih opsi, kirim suara, lihat hasil */
export default function PollWidget() {
  const poll = getHome().poll
  const [choice, setChoice] = useState(null)
  const [results, setResults] = useState(null)
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    if (hasVoted()) return setMsg('Anda sudah memberikan suara. Terima kasih.')
    if (choice === null) return setMsg('Silahkan pilih salah satu jawaban.')
    setLoading(true)
    setResults(await votePoll(choice))
    setMsg('Terima kasih atas partisipasi Anda.')
    setLoading(false)
  }

  const show = () => {
    setResults(getPollResults())
    setMsg('')
  }

  return (
    <>
      <SectionTitle title="Jajak Pendapat" className="text-uppercase" />
      <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }}>
        <div className="card-body p-2">
          <div className="text-left text-primary">
            <b>{poll.question}</b>
            <hr />
            {!results ? (
              <form onSubmit={(e) => e.preventDefault()}>
                {poll.options.map((o) => (
                  <div key={o.id}>
                    <label className="pointer mb-1">
                      <input
                        className="pointer"
                        type="radio"
                        name="poling_id"
                        value={o.id}
                        checked={choice === o.id}
                        onChange={() => setChoice(o.id)}
                      />{' '}
                      <span style={{ color: '#666', fontSize: 14, padding: 2 }}>{o.label}</span>
                    </label>
                  </div>
                ))}
                <hr />
                <div className="d-flex">
                  <button
                    type="button"
                    style={{ width: 110, padding: 2, fontSize: 12 }}
                    className="btn btn-primary mr-1"
                    onClick={submit}
                    disabled={loading}
                  >
                    PILIH
                  </button>
                  <button type="button" style={{ width: 110, padding: 2, fontSize: 12 }} className="btn btn-info" onClick={show}>
                    LIHAT HASIL
                  </button>
                </div>
              </form>
            ) : (
              <div>
                {results.map((r) => (
                  <div key={r.id} className="mb-2">
                    <div className="d-flex justify-content-between" style={{ fontSize: 13, color: '#666' }}>
                      <span>{r.label}</span>
                      <span>
                        {r.percent}% ({r.votes})
                      </span>
                    </div>
                    <div className="progress" style={{ height: 10 }}>
                      <div className="progress-bar" role="progressbar" style={{ width: `${r.percent}%` }} />
                    </div>
                  </div>
                ))}
                <button type="button" className="btn btn-light btn-sm mt-1" onClick={() => setResults(null)}>
                  Kembali
                </button>
              </div>
            )}
            {msg && <div className="mt-2 text-danger" style={{ fontSize: 12 }}>{msg}</div>}
          </div>
        </div>
      </div>
    </>
  )
}
