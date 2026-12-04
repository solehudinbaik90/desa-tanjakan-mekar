import { Link } from 'react-router-dom'

/** Judul bagian bergaris (class .section-title) dengan tautan "MORE" opsional */
export default function SectionTitle({ title, to, more = false, className = '' }) {
  return (
    <div className={`section-title ${className}`}>
      {more ? (
        <h1 className="d-flex justify-content-between">
          <Link className="text-uppercase" to={to}>
            {title}
          </Link>
          <span className="pr-2" style={{ fontSize: 14, paddingTop: 2 }}>
            <Link to={to}>
              MORE <i className="fas fa-chevron-right" />
            </Link>
          </span>
        </h1>
      ) : (
        <h1 className="text-uppercase">{to ? <Link to={to}>{title}</Link> : title}</h1>
      )}
    </div>
  )
}
