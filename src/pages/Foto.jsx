import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getAlbums } from '../services/api'
import PageLayout from '../layout/PageLayout'

export default function Foto() {
  useDocumentTitle('Galeri Foto')
  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">Galeri Foto</h1>
      </div>
      <div className="row">
        {getAlbums().map((a) => (
          <div className="col-md-6 mb-4" key={a.id}>
            <div className="jl_topik_center blog-style-one blog-small-grid">
              <div className="jl_topik_center_w jl_radus_e" style={{ maxHeight: 250 }}>
                <div className="jl_f_img_bg" style={{ backgroundImage: `url('${a.cover}')` }} />
                <Link className="jl_f_img_link" to={`/foto/detail/${a.id}`} />
                <div className="text-box">
                  <div className="jl_post_meta">
                    <span className="jl_post_meta jl_f_cat">
                      <a className="post-category-color-text" style={{ background: '#305b90' }}>
                        {a.count}
                      </a>
                    </span>
                  </div>
                  <h3>
                    <Link to={`/foto/detail/${a.id}`}>{a.title}</Link>
                  </h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
