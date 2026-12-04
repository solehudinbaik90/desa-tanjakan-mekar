import useDocumentTitle from '../hooks/useDocumentTitle'
import PageLayout from '../layout/PageLayout'
import InfoNote from './InfoNote'

/** Kerangka halaman daftar (layanan / pengumuman / agenda) */
export default function ListGroupPage({ title, heading, children }) {
  useDocumentTitle(title)
  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="d-flex justify-content-between">
          <a className="text-uppercase">{heading}</a>
          <span className="pr-2" style={{ fontSize: 14, paddingTop: 2 }} />
        </h1>
      </div>
      <div className="row mb-4">
        <div className="col-md-12 col-12">
          <div className="entry-content">
            <InfoNote />
            {children}
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

export function ListItem({ title, onClick, children }) {
  return (
    <div className="list-group mt-2">
      <div className="list-group-item list-group-item-action" onClick={onClick}>
        <div className="row no-gutters pointer">
          <div className="media">
            <div className="media-body">
              <a style={{ fontSize: 16, lineHeight: '19px', marginBottom: 0, color: '#696969' }}>{title}</a>
              <div className="list-posted">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
