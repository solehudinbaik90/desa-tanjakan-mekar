import Sidebar from './Sidebar'

/**
 * Kerangka halaman dalam: kolom konten kiri + sidebar kanan.
 * Mengikuti struktur .jl_home_bw > section.home_section1 > .container > .row
 */
export default function PageLayout({
  children,
  sections,
  kategoriTitle,
  activeCategory,
  wide = false, // kolom 9/3 (halaman pegawai)
  post = false, // gaya halaman artikel (loop-large-post)
  noSidebar = false,
}) {
  const left = wide ? 'col-md-9 col-sm-12' : post ? 'col-md-8 loop-large-post' : 'col-md-8 col-sm-12'
  const right = wide ? 'col-md-3 col-sm-12 mb-2 sidebar' : post ? 'col-md-4 col-sm-12 sidebar' : 'col-md-4 col-sm-12 mb-2 sidebar'
  return (
    <div className="jl_home_bw">
      <section className={post ? 'clearfix jl_spost' : 'home_section1'} id={post ? 'content_main' : undefined}>
        <div className="container">
          <div className={`row ${post ? 'main_content' : ''}`}>
            <div className={noSidebar ? 'col-md-12' : left} id={post ? 'content' : undefined}>
              {children}
            </div>
            {!noSidebar && (
              <div className={right}>
                <Sidebar sections={sections} kategoriTitle={kategoriTitle} activeCategory={activeCategory} />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
