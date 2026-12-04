/** Paginasi bootstrap (1 2 3 › ») */
export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  const go = (e, p) => {
    e.preventDefault()
    onChange(p)
  }
  const nums = Array.from({ length: pages }, (_, i) => i + 1)
  return (
    <nav aria-label="Page navigation">
      <ul className="pagination">
        {page > 1 && (
          <>
            <li className="page-item">
              <a className="page-link" href="#first" aria-label="First" onClick={(e) => go(e, 1)}>
                <span aria-hidden="true">«</span>
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#prev" aria-label="Previous" onClick={(e) => go(e, page - 1)}>
                <span aria-hidden="true">‹</span>
              </a>
            </li>
          </>
        )}
        {nums.map((p) => (
          <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
            <a className="page-link" href={`#page-${p}`} onClick={(e) => go(e, p)}>
              {p}
            </a>
          </li>
        ))}
        {page < pages && (
          <>
            <li className="page-item">
              <a className="page-link" href="#next" aria-label="Next" onClick={(e) => go(e, page + 1)}>
                <span aria-hidden="true">›</span>
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#last" aria-label="Last" onClick={(e) => go(e, pages)}>
                <span aria-hidden="true">»</span>
              </a>
            </li>
          </>
        )}
      </ul>
    </nav>
  )
}
