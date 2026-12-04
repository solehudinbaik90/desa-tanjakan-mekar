/** Render HTML konten CMS (isi berita/halaman statis) */
export default function ContentHtml({ html, className = '' }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
