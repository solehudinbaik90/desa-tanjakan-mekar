import { useEffect } from 'react'
import { createPortal } from 'react-dom'

/** Modal bergaya bootstrap 4 (tanpa jQuery). Tutup dengan Esc, klik tombol, atau (opsional) klik latar. */
export default function Modal({ title, children, onClose, size = 'lg', footer = true, backdropClose = true }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <>
      <div
        className="modal fade show"
        style={{ display: 'block', overflowY: 'auto' }}
        role="dialog"
        aria-modal="true"
        onMouseDown={(e) => backdropClose && e.target === e.currentTarget && onClose()}
      >
        <div className={`modal-dialog modal-${size} modal-dialog-centered`} role="document">
          <div className="modal-content">
            {title && (
              <div className="modal-header">
                <h5 className="modal-title">{title}</h5>
                <button type="button" className="close" aria-label="Tutup" onClick={onClose}>
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
            )}
            <div className="modal-body">{children}</div>
            {footer && (
              <div className="modal-footer p-1">
                <button type="button" className="ml-3 btn btn-danger" onClick={onClose}>
                  Tutup
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>,
    document.body,
  )
}
