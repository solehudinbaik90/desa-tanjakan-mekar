import { Link } from 'react-router-dom'
import { imgFallback } from '../services/utils'

const authorLink = (name) => `/author/1/${encodeURIComponent(name)}`

/**
 * Kartu berita. variant:
 *  - 'side'    : 4/8 kolom (samping berita utama di beranda)
 *  - 'list'    : 3/9 kolom (TERKINI / ARTIKEL di beranda)
 *  - 'populer' : nomor urut + judul (sidebar TERPOPULER)
 *  - 'full'    : kartu daftar berita dengan ringkasan
 */
export default function NewsCard({ item, variant = 'list', rank, byAuthor = false }) {
  const url = `/${item.slug}`
  const catLink = `/category/${item.categorySlug}`

  const meta = (
    <span className="jl_post_meta">
      <span className="text-primary">
        {byAuthor ? <Link to={authorLink(item.author)}>{item.author}</Link> : <Link to={catLink}>{item.category}</Link>}
      </span>
      <span> | </span>
      <span className="post-date" style={{ color: '#647277' }}>
        {item.date}
      </span>
    </span>
  )

  if (variant === 'populer') {
    return (
      <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }}>
        <div className="card-body p-1">
          <div className="row align-items-center justify-content-center">
            <div className="col-2 pr-0">
              <h3 className="text-primary pl-3">{rank}</h3>
            </div>
            <div className="col-10 pl-0">
              <h3 className="title-card">
                <Link to={url} tabIndex={-1}>
                  {item.title}
                </Link>
              </h3>
              <span className="jl_post_meta">
                <span className="text-primary">
                  <Link to={catLink} className="cate">
                    {item.category}
                  </Link>
                </span>
                <span> | </span>
                <span className="post-date" style={{ color: '#647277' }}>
                  {item.date}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'full') {
    return (
      <div className="col-md-12 col-12">
        <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }}>
          <div className="card-body p-1">
            <div className="row align-items-center">
              <div className="col-3 p-0 pl-3">
                <Link to={url}>
                  <img src={item.img} alt={item.title} className="rounded" onError={imgFallback} />
                </Link>
              </div>
              <div className="col-9">
                <div className="d-block d-sm-none">
                  <h5 className="title-card">
                    <Link to={url} tabIndex={-1}>
                      {item.title}
                    </Link>
                  </h5>
                </div>
                <div className="d-none d-md-block">
                  <h6 className="title-cardx">
                    <Link to={url} tabIndex={-1}>
                      {item.title}
                    </Link>
                  </h6>
                </div>
                <span className="jl_post_meta">
                  <span className="text-primary">
                    <Link className="cate" to={authorLink(item.author)}>
                      <i className="fas fa-user" />
                      {item.author}
                    </Link>
                  </span>
                  <span> | </span>
                  <span className="text-primary">
                    <Link className="cate" to={catLink}>
                      <i className="mdi mdi-folder-multiple" />
                      {item.category}
                    </Link>
                  </span>
                  <span> | </span>
                  <span className="post-date" style={{ color: '#647277' }}>
                    <i className="mdi mdi-calendar-multiple-check" />
                    {item.date}
                  </span>
                  <div className="d-none d-md-block">
                    <p>
                      {item.excerpt}
                      <span className="float-right">
                        {' '}
                        <Link className="btn btn-block btn-light btn-sm text-light" to={url}>
                          Selengkapnya »
                        </Link>
                      </span>
                    </p>
                  </div>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'side') {
    return (
      <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }}>
        <div className="card-body p-1">
          <div className="row align-items-center justify-content-center">
            <div className="col-4 pr-2">
              <Link to={url}>
                <img src={item.img} alt={item.title} className="rounded" onError={imgFallback} />
              </Link>
            </div>
            <div className="col-8 pl-0">
              <h3 className="title-card">
                <Link to={url} tabIndex={-1}>
                  {item.title}
                </Link>
              </h3>
              {meta}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 'list'
  return (
    <div className="col-md-6 col-12">
      <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }}>
        <div className="card-body p-1">
          <div className="row align-items-center">
            <div className="col-3 p-0  pl-3">
              <Link to={url}>
                <img src={item.img} alt={item.title} className="rounded" onError={imgFallback} />
              </Link>
            </div>
            <div className="col-9">
              <h3 className="title-card">
                <Link to={url} tabIndex={-1}>
                  {item.title}
                </Link>
              </h3>
              {meta}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
