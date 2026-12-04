import useDocumentTitle from '../hooks/useDocumentTitle'
import { getVideos } from '../services/api'
import PageLayout from '../layout/PageLayout'

export default function Video() {
  useDocumentTitle('Galeri Video')
  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">Galeri Video</h1>
      </div>
      <div className="row">
        {getVideos().map((v) => (
          <div className="col-md-6 mb-4" key={v.id}>
            <div className="card-mod jl_grid_w shadow-sm">
              <div className="embed-responsive embed-responsive-16by9">
                <iframe
                  className="embed-responsive-item"
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={v.title}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
              <div className="video-text p-2">
                <h3>{v.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
