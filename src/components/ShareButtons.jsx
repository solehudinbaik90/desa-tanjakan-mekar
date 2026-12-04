import { useState } from 'react'
import { site } from '../data'

/** Tombol bagikan: Facebook, Twitter, WhatsApp, salin tautan */
export default function ShareButtons({ slug }) {
  const [copied, setCopied] = useState(false)
  const url = `${site.baseUrl}/${slug}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
    } catch {
      /* clipboard tidak tersedia */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="jl_single_share_wrapper jl_clear_at">
      <ul className="single_post_share_icon_post">
        <li className="single_post_share_facebook">
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer">
            <i className="jli-facebook" />
          </a>
        </li>
        <li className="single_post_share_twitter">
          <a href={`https://twitter.com/intent/tweet?url=${url}`} target="_blank" rel="noreferrer">
            <i className="jli-twitter" />
          </a>
        </li>
        <li className="single_post_share_whatsapp">
          <a href={`whatsapp://send?text=${url}`} target="_blank" rel="noreferrer">
            <i className="fab fa-whatsapp" />
          </a>
        </li>
        <li className="single_post_share_linkedin">
          <a onClick={copy} role="button" title={copied ? 'Tautan disalin' : 'Salin tautan'} style={{ cursor: 'pointer' }}>
            <i className={copied ? 'fa fa-check' : 'jli-link'} />
          </a>
        </li>
      </ul>
    </div>
  )
}
