import { useTheme } from '../context/ThemeContext'

/** Tombol mode siang/malam (markup & class sama dengan situs asli) */
export default function DayNightToggle() {
  const { dark, setDark } = useTheme()
  return (
    <div className={`jl_day_night ${dark ? 'jl_night_en' : 'jl_day_en'}`}>
      <span className="jl-night-toggle-icon">
        <span className="jl_moon" onClick={() => setDark(true)} role="button" aria-label="Mode gelap">
          <i className="jli-moon" />
        </span>
        <span className="jl_sun" onClick={() => setDark(false)} role="button" aria-label="Mode terang">
          <i className="jli-sun" />
        </span>
      </span>
    </div>
  )
}
