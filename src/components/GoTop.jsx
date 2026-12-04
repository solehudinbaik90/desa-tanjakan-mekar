import useScrollPosition from '../hooks/useScrollPosition'

/** Tombol kembali ke atas (muncul setelah scroll > 500px) */
export default function GoTop() {
  const y = useScrollPosition()
  const top = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <div id="go-top" style={{ display: y > 500 ? 'block' : 'none' }}>
      <a href="#top" onClick={top} aria-label="Kembali ke atas">
        <i className="jli-up-chevron" />
      </a>
    </div>
  )
}
