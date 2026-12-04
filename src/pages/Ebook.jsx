import useDocumentTitle from '../hooks/useDocumentTitle'
import { getEbooks } from '../services/api'
import { useUI } from '../context/UIContext'
import { imgFallback } from '../services/utils'
import PageLayout from '../layout/PageLayout'

export default function Ebook() {
  useDocumentTitle('E-Book')
  const { openModal } = useUI()
  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">E-Book</h1>
      </div>
      <div className="row">
        {getEbooks().map((b) => (
          <div className="col-md-4 col-6 mb-4" key={b.id}>
            <div className="card shadow-sm h-100 text-center">
              <a className="pointer" onClick={() => openModal('ebook', b)}>
                <img src={b.thumb} alt={b.title} className="img-fluid" onError={imgFallback} />
              </a>
              <div className="card-body p-2">
                {b.title && <h3 className="title-card">{b.title}</h3>}
                <small className="text-muted d-block mb-2">{b.category}</small>
                <a className="btn btn-sm btn-success" href={b.pdf} target="_blank" rel="noreferrer">
                  Baca Buku
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
