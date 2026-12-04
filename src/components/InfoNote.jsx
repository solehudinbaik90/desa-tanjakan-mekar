import { Link } from 'react-router-dom'

/** Kotak info biru muda "Anda punya pertanyaan ..." */
export default function InfoNote({ children, to = '/masukansaran', light = false }) {
  return (
    <div
      className={`alert p-2 shadow-sm ${light ? 'alert-light' : ''}`}
      style={{ backgroundColor: light ? '#f4f4f4' : '#AFEEEE', borderColor: '#e3e3e3' }}
    >
      {children || (
        <>
          Anda Punya pertanyaan, keluhan, masukan atau saran, seputar pelayanan kami? Silahkan klik{' '}
          <Link to={to}>
            <b>disini</b>
          </Link>
          , untuk sampaikan.
        </>
      )}
    </div>
  )
}
