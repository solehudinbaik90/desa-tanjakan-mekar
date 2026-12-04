import { Link } from 'react-router-dom'
import ContentHtml from './ContentHtml'
import ShareButtons from './ShareButtons'
import { imgFallback } from '../services/utils'

const Crumb = ({ to, children }) => (
  <span className="meta-category-small single_meta_category">
    {to ? (
      <Link className="post-category-color-text" to={to} style={{ background: '#305b90' }}>
        {children}
      </Link>
    ) : (
      <a className="post-category-color-text" style={{ background: '#305b90' }}>
        {children}
      </a>
    )}
  </span>
)

/** Tampilan satu tulisan (berita atau halaman statis) - markup sama dengan situs asli */
export default function ArticleView({ title, category, categoryTo, author, authorRole, date, views, img, caption, content, slug, showAuthorAvatar = true }) {
  return (
    <div className="widget_container content_page">
      <div className="post type-post status-publish format-standard has-post-thumbnail hentry">
        <div className="single_section_content box blog_large_post_style">
          <div className="jl_single_style2" id="generate-linkxx">
            <div className="single_post_entry_content single_bellow_left_align jl_top_single_title jl_top_title_feature">
              <Crumb to="/">
                <i className="fa fa-home" />
              </Crumb>
              <Crumb>
                <i className="fa fa-chevron-right" />
              </Crumb>
              <Crumb to={categoryTo}>{category}</Crumb>
              <div className="d-none d-lg-block d-xl-block">
                <Crumb>
                  <i className="fa fa-chevron-right" />
                </Crumb>
                <Crumb>{title}</Crumb>
              </div>
              <h6>
                <span className="badge badge-light-primary" />
              </h6>
              <div className="section-title">
                <h2 className="">{title}</h2>
              </div>
              <span className="jl_post_meta">
                <div className="d-flex align-items-center justify-content-between">
                  <ul className="entry__meta" style={{ padding: 0 }}>
                    <li className="author-avatar penulis-info">
                      <div className="d-flex align-items-center">
                        <div className="row">
                          {showAuthorAvatar && (
                            <div className="col-3">
                              <Link to={`/author/1/${encodeURIComponent(author)}`}>
                                <img
                                  alt=""
                                  className="pic alignnone photo"
                                  style={{ maxWidth: 30 }}
                                  src="https://plus3.datagoe.com/public/img/user/1649394521_dd7f9ba3dc6b70c44beb.png"
                                  onError={imgFallback}
                                />
                              </Link>
                            </div>
                          )}
                          <div className="col-9">
                            <Link to={`/author/1/${encodeURIComponent(author)}`} style={{ textDecoration: 'none' }}>
                              <span className="entry-author__name">
                                {author} <i className="fa fa-check-circle" style={{ color: '#305b90' }} />
                              </span>
                            </Link>
                            <br />
                            <span style={{ fontSize: 12 }}>{authorRole || 'Global Administrator'}</span>
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <ul className="entry__meta text-right">
                    <li className="entry__meta-date">
                      <span style={{ color: '#305b90' }}>
                        {date} | Dibaca : {views ?? 0} x
                      </span>
                    </li>
                  </ul>
                </div>
              </span>
            </div>
            {img && (
              <div className="single_content_header jl_single_feature_below">
                <div>
                  <img alt={title} height="650" width="1000" loading="lazy" src={img} onError={imgFallback} style={{ maxWidth: '100%', height: 'auto' }} />
                </div>
              </div>
            )}
          </div>
          {caption && <span className="text-secondary">{caption}</span>}
          <div className="post_content_w mt-4">
            <div className="post_sw">
              <div className="post_s">
                <ShareButtons slug={slug} />
              </div>
            </div>
            <div className="post_content jl_content">
              <ContentHtml html={content} />
              <hr />
            </div>
          </div>
          <div className="clearfix" />
          <br />
          <a href="https://datagoe.com/" target="_blank" rel="noreferrer" title="Dapatkan full source code Asli ">
            <img
              alt="Dapatkan full source code Asli "
              className="img-fluid position-relative rounded"
              src="https://plus3.datagoe.com/public/img/banner/1751101798_7249ef93f0a33ab43750.png"
              style={{ width: '100%', height: 'auto' }}
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </a>
          <hr />
        </div>
      </div>
    </div>
  )
}
