import { Link, useParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getAlbum, getAlbumPhotos } from '../services/api'
import { useUI } from '../context/UIContext'
import { imgFallback } from '../services/utils'
import PageLayout from '../layout/PageLayout'

export default function FotoDetail() {
  const { id } = useParams()
  const album = getAlbum(id)
  const { openModal } = useUI()
  useDocumentTitle(album ? `Album ${album.title}` : 'Album')
  const photos = album ? getAlbumPhotos(album.title) : []
  const list = photos.length ? photos : album ? [{ id: 0, album: album.title, title: album.title, img: album.cover, date: '' }] : []

  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="d-flex justify-content-between">
          <a className="text-uppercase">{album?.title || 'Album tidak ditemukan'}</a>
          <span className="pr-2" style={{ fontSize: 14 }}>
            <Link to="/foto">
              <i className="fas fa-chevron-left" /> Kembali
            </Link>
          </span>
        </h1>
      </div>
      <div className="row">
        {list.map((f, i) => (
          <div className="col-md-6 mb-3" key={f.id || i}>
            <div className="card shadow-sm">
              <a className="pointer" onClick={() => openModal('foto', f)}>
                <img src={f.img} alt={f.title} className="img-fluid w-100 rounded" onError={imgFallback} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
