import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUI } from '../context/UIContext'

/** Kotak pencarian layar penuh (.search_form_menu_personal) */
export default function SearchOverlay() {
  const { searchOpen, toggleSearch, closeSearch } = useUI()
  const [keyword, setKeyword] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 100)
  }, [searchOpen])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeSearch()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [closeSearch])

  const submit = (e) => {
    e.preventDefault()
    const k = keyword.trim()
    if (!k) return
    closeSearch()
    navigate(`/cari?keyword=${encodeURIComponent(k)}`)
    setKeyword('')
  }

  return (
    <div className={`search_form_menu_personal ${searchOpen ? 'search_form_menu_personal_active' : ''}`}>
      <div className="menu_mobile_large_close">
        <span className="jl_close_wapper search_form_menu_personal_click" onClick={toggleSearch}>
          <span className="jl_close_1" />
          <span className="jl_close_2" />
        </span>
      </div>
      <form className="searchform_theme" onSubmit={submit}>
        <input
          ref={inputRef}
          type="text"
          name="keyword"
          id="keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Pencarian..."
          className="search_btn"
          autoComplete="off"
        />
        <button type="submit" className="button">
          <i className="jli-search" />
        </button>
      </form>
    </div>
  )
}
