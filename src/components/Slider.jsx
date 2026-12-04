import { Children, useCallback, useEffect, useRef, useState } from 'react'
import useWindowWidth from '../hooks/useWindowWidth'

/**
 * Pengganti slick-carousel (tanpa jQuery) dengan nama class yang sama
 * sehingga CSS template asli tetap berlaku.
 * Props mengikuti atribut data-* pada situs asli:
 * items / xs / sm / md / lg / xl, arrows, dots, autoplay, autoplaySpeed, speed, loop
 */
function perViewFor(width, p) {
  if (width <= 479) return p.xs
  if (width <= 767) return p.sm
  if (width <= 991) return p.md
  if (width <= 1199) return p.lg
  return p.xl
}

export default function Slider({
  children,
  items = 1,
  xs,
  sm,
  md,
  lg,
  xl,
  arrows = true,
  dots = false,
  autoplay = true,
  autoplaySpeed = 7000,
  speed = 500,
  loop = true,
  className = '',
}) {
  const slides = Children.toArray(children)
  const n = slides.length
  const width = useWindowWidth()
  const perView = Math.max(
    1,
    Math.min(
      n || 1,
      perViewFor(width, {
        xs: xs ?? items,
        sm: sm ?? items,
        md: md ?? items,
        lg: lg ?? items,
        xl: xl ?? items,
      }),
    ),
  )
  const maxIndex = Math.max(0, n - perView)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef(null)
  const canSlide = maxIndex > 0

  const go = useCallback(
    (i) => {
      if (i > maxIndex) setIndex(loop ? 0 : maxIndex)
      else if (i < 0) setIndex(loop ? maxIndex : 0)
      else setIndex(i)
    },
    [maxIndex, loop],
  )

  // jaga index tetap valid saat jumlah item/viewport berubah
  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex)
  }, [index, maxIndex])

  useEffect(() => {
    if (!autoplay || paused || !canSlide) return undefined
    const t = setInterval(() => setIndex((i) => (i >= maxIndex ? (loop ? 0 : i) : i + 1)), autoplaySpeed)
    return () => clearInterval(t)
  }, [autoplay, paused, canSlide, autoplaySpeed, maxIndex, loop])

  const onDown = (e) => {
    startX.current = e.clientX
  }
  const onUp = (e) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
  }

  if (!n) return null

  return (
    <div
      className={`jl-eb-slider slick-initialized slick-slider ${dots && canSlide ? 'slick-dotted' : ''} ${className}`}
      style={{ position: 'relative' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={() => (startX.current = null)}
    >
      {arrows && canSlide && (
        <div className="jl-slider-prev jl_es_pre slick-arrow" role="button" aria-label="Sebelumnya" onClick={() => go(index - 1)}>
          <i className="jli-left-chevron" />
        </div>
      )}
      <div className="slick-list" style={{ overflow: 'hidden' }}>
        <div
          className="slick-track"
          style={{
            display: 'flex',
            width: `${(n * 100) / perView}%`,
            transform: `translateX(-${(index * 100) / n}%)`,
            transition: `transform ${speed}ms ease`,
          }}
        >
          {slides.map((child, i) => {
            const active = i >= index && i < index + perView
            return (
              <div
                key={child.key ?? i}
                className={`slick-slide ${active ? 'slick-active' : ''}`}
                style={{ width: `${100 / n}%`, display: 'block', float: 'none' }}
                aria-hidden={!active}
              >
                <div>{child}</div>
              </div>
            )
          })}
        </div>
      </div>
      {arrows && canSlide && (
        <div className="jl-slider-next jl_es_next slick-arrow" role="button" aria-label="Berikutnya" onClick={() => go(index + 1)}>
          <i className="jli-right-chevron" />
        </div>
      )}
      {dots && canSlide && (
        <ul className="jl_s_pagination slick-dots" role="tablist">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <li key={i} className={i === index ? 'slick-active' : ''}>
              <button type="button" aria-label={`Slide ${i + 1}`} onClick={() => go(i)}>
                {i + 1}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
