import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import useLocalStorage from '../hooks/useLocalStorage'

/**
 * Menu aksesibilitas (pengganti plugin acc.js pada situs asli).
 * Memakai class CSS asli dari /template/backend/morvin/__accessibilty/style.css
 * yang bekerja dengan menambah class pada <body>.
 */
const FEATURES = [
  { key: 'bright-contrast', label: 'Kontras Terang', icon: '◐' },
  { key: 'dark-contrast', label: 'Kontras Gelap', icon: '◑' },
  { key: 'monochrome', label: 'Monokrom', icon: '▒' },
  { key: 'highlight-link', label: 'Sorot Tautan', icon: '🔗' },
  { key: 'highlight-titles', label: 'Sorot Judul', icon: 'H' },
  { key: 'readable-font-family', label: 'Font Mudah Dibaca', icon: 'Aa' },
  { key: 'transitions-disabled', label: 'Matikan Animasi', icon: '⏸' },
]
const EXCLUSIVE = ['bright-contrast', 'dark-contrast']

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useLocalStorage('acc-features', [])
  const [fontScale, setFontScale] = useLocalStorage('acc-font', 100)

  useEffect(() => {
    FEATURES.forEach((f) => document.body.classList.toggle(`accessibility-${f.key}`, active.includes(f.key)))
  }, [active])

  useEffect(() => {
    document.documentElement.style.fontSize = fontScale === 100 ? '' : `${fontScale}%`
  }, [fontScale])

  const toggle = (key) =>
    setActive((a) => {
      if (a.includes(key)) return a.filter((k) => k !== key)
      const next = EXCLUSIVE.includes(key) ? a.filter((k) => !EXCLUSIVE.includes(k)) : a
      return [...next, key]
    })

  const reset = () => {
    setActive([])
    setFontScale(100)
  }

  return createPortal(
    <div className="accessibility">
      <div className={`accessibility-menu ${open ? 'accessibility-menu-opened' : ''}`}>
        <button
          type="button"
          className="accessibility accessibility-menu-trigger"
          aria-label="Menu aksesibilitas"
          onClick={() => setOpen((o) => !o)}
        >
          <i className="accessibility" style={{ fontStyle: 'normal', fontSize: '1.4rem' }}>
            ♿
          </i>
        </button>
        <div className="accessibility-menu-container" aria-hidden={!open}>
          <div className="accessibility-menu-header">
            <button type="button" className="accessibility-menu-close-trigger" onClick={() => setOpen(false)} aria-label="Tutup">
              ✕
            </button>
            <h3>Aksesibilitas</h3>
          </div>
          <div className="accessibility-menu-body">
            <div className="accessibility-layout-features">
              <div className="accessibility-feature">
                <button type="button" onClick={() => setFontScale((s) => Math.min(150, s + 10))}>
                  <i style={{ fontStyle: 'normal' }}>A+</i>
                  <span>Perbesar Teks</span>
                </button>
              </div>
              <div className="accessibility-feature">
                <button type="button" onClick={() => setFontScale((s) => Math.max(70, s - 10))}>
                  <i style={{ fontStyle: 'normal' }}>A-</i>
                  <span>Perkecil Teks</span>
                </button>
              </div>
              {FEATURES.map((f) => (
                <div key={f.key} className={`accessibility-feature ${active.includes(f.key) ? 'accessibility-feature-activated' : ''}`}>
                  <button type="button" onClick={() => toggle(f.key)}>
                    <i style={{ fontStyle: 'normal' }}>{f.icon}</i>
                    <span>{f.label}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="accessibility-menu-footer">
            <button type="button" onClick={reset}>
              <i style={{ fontStyle: 'normal' }}>↺</i>
              <span>Atur Ulang</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
