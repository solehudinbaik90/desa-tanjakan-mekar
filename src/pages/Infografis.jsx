import useDocumentTitle from '../hooks/useDocumentTitle'
import { getInfografis } from '../services/api'
import { useUI } from '../context/UIContext'
import { imgFallback } from '../services/utils'
import PageLayout from '../layout/PageLayout'

export default function Infografis() {
  useDocumentTitle('Infografis')
  const { openModal } = useUI()
  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">Kumpulan Infografis</h1>
      </div>
      <div className="row">
        {getInfografis().map((it) => (
          <div className="col-md-6 mb-4" key={it.id}>
            <div className="card shadow-sm">
              <a className="pointer" onClick={() => openModal('info', it)}>
                <img src={it.img} alt={it.title} className="img-fluid w-100 rounded-top" onError={imgFallback} />
              </a>
              <div className="card-body p-2">
                <h3 className="title-card">
                  <a className="pointer" onClick={() => openModal('info', it)}>
                    {it.title}
                  </a>
                </h3>
                <a className="btn btn-sm btn-primary" href={it.img} download target="_blank" rel="noreferrer">
                  <i className="fas fa-download" /> Unduh
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
