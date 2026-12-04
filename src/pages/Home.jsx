import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getHome, getNewsBySlug, getPegawai } from '../services/api'
import { homeLayout } from '../data/homeLayout'
import { useUI } from '../context/UIContext'
import { imgFallback } from '../services/utils'
import Slider from '../components/Slider'
import BannerSlider from '../components/BannerSlider'
import AnnouncementMarquee from '../components/AnnouncementMarquee'
import CounterSlider from '../components/CounterSlider'
import NewsCard from '../components/NewsCard'
import SectionTitle from '../components/SectionTitle'
import PegawaiSlider from '../components/PegawaiSlider'
import InfografisSlider from '../components/InfografisSlider'
import PollWidget from '../components/PollWidget'
import AgendaWidget from '../components/AgendaWidget'
import { getEbooks, getPopular } from '../services/api'

const pick = (slugs) => slugs.map(getNewsBySlug).filter(Boolean)

export default function Home() {
  useDocumentTitle('')
  const { openModal } = useUI()
  const home = getHome()
  const hero = getNewsBySlug(homeLayout.hero)
  const ebooks = getEbooks()

  return (
    <>
      <div className="jl_home_bw">
        <section className="home_section1">
          <div className="container">
            {/* Banner utama + pengumuman */}
            <div className="row ">
              <div className="col-md-12 col-sm-12">
                <BannerSlider banners={home.heroBanners} className="mb-0" />
              </div>
              <div className="col-md-12 col-sm-12 mb-3">
                <AnnouncementMarquee />
              </div>
            </div>

            {/* Berita utama */}
            <section>
              <div className="row">
                <div className="col-md-8 col-sm-12">
                  <div className="jl_m_center blog-style-one blog-small-grid">
                    <div className="jl-w-slider jl_full_feature_w">
                      <Slider items={1} dots={false}>
                        {[hero].filter(Boolean).map((n) => (
                          <div className="item-slide jl_m_center_w jl_radus_e" key={n.slug}>
                            <div className="slide-inner">
                              <div className="jl_m_center_w jl_radus_e">
                                <div className="jl_f_img_bg" style={{ backgroundImage: `url('${n.img}')` }} />
                                <Link to={`/${n.slug}`} className="jl_f_img_link" />
                                <div className="text-box">
                                  <div className="d-flex align-items-center">
                                    <span className="badge badge-primary">
                                      <Link to={`/category/${n.categorySlug}`}>{n.category}</Link>
                                    </span>
                                    <span className="jl_post_meta pl-2 pb-3">
                                      <span className="post-date" style={{ color: '#305b90' }}>
                                        {' '}
                                        {n.date}
                                      </span>
                                    </span>
                                  </div>
                                  <h3>
                                    <Link to={`/${n.slug}`}>{n.title}</Link>
                                  </h3>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </Slider>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 col-sm-12">
                  {pick(homeLayout.side).map((n) => (
                    <NewsCard key={n.slug} item={n} variant="side" />
                  ))}
                </div>
              </div>
            </section>

            <div className="row">
              {/* ------------------------- kolom kiri ------------------------- */}
              <div className="col-md-8 col-sm-12">
                <CounterSlider counters={home.counters} />

                <SectionTitle title="TERKINI" to="/berita" more />
                <div className="row mb-4">
                  {pick(homeLayout.terkini).map((n) => (
                    <NewsCard key={n.slug} item={n} variant="list" />
                  ))}
                </div>

                {/* iklan tengah */}
                <BannerSlider banners={home.midBanners} className="mb-4" />

                {/* pegawai */}
                <div className="box mt-2">
                  <div className="container my-5">
                    <SectionTitle title="PEGAWAI" to="/pegawai" more />
                    <PegawaiSlider list={home.pegawaiHome} />
                  </div>
                </div>

                <SectionTitle title="ARTIKEL" to="/category/artikel" more />
                <div className="row mb-4">
                  {pick(homeLayout.artikel).map((n) => (
                    <NewsCard key={n.slug} item={n} variant="list" byAuthor />
                  ))}
                </div>

                {/* informasi instansi */}
                <section className="">
                  <SectionTitle title="INFORMASI INSTANSI" to="/layanan" />
                  <div className="jl-w-slider jl_full_feature_w">
                    <Slider items={4} xs={2} sm={2} md={3} lg={3} xl={3}>
                      {home.sections.map((s) => {
                        const route = homeLayout.sectionRoutes[s.href] || '/'
                        const external = /^https?:/.test(route)
                        const Btn = ({ children }) =>
                          external ? (
                            <a href={route} target="_blank" rel="noreferrer">
                              {children}
                            </a>
                          ) : (
                            <Link to={route}>{children}</Link>
                          )
                        return (
                          <div className="item-slide" style={{ marginTop: 60 }} key={s.title}>
                            <div className="container">
                              <div className="card card-profile shadow-sm">
                                <div className="card-body p-1">
                                  <div className="profile-image-wrapper">
                                    <div className="profile-image">
                                      <div className="avatar">
                                        <img src={s.img} alt="Card Picture" onError={imgFallback} />
                                      </div>
                                    </div>
                                  </div>
                                  <h3 className="title-card" style={{ paddingTop: 60 }}>
                                    <Btn>{s.title}</Btn>
                                  </h3>
                                  <Btn>
                                    <span className="badge badge-light-primary profile-badge">
                                      Kunjungi <i className="fas fa-arrow-right" />
                                    </span>
                                  </Btn>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </Slider>
                  </div>
                </section>

                {/* ebook */}
                <SectionTitle title="EBOOK" to="/ebook" more />
                <div className="widget_jl_wrapper">
                  <div className="bt_post_widget">
                    <div className="row">
                      {ebooks.slice(0, 2).map((b) => (
                        <div className="col-md-6 mb-4" key={b.id}>
                          <div className="jl_topik_center blog-style-one blog-small-grid">
                            <div className="jl_topik_center_w jl_radus_e" style={{ maxHeight: '350px' }}>
                              <div className="jl_f_img_bg" style={{ backgroundImage: `url('${b.thumb}')` }} />
                              <a className="jl_f_img_link pointer" onClick={() => openModal('ebook', b)} title="Lihat Detail" />
                              <div className="text-box">
                                <div className="jl_post_meta">
                                  <span className="jl_post_meta jl_f_cat">
                                    <a className="post-category-color-text" style={{ background: '#305b90' }}>
                                      {b.category}
                                    </a>
                                  </span>
                                </div>
                                <h3>
                                  <a href={b.pdf} target="_blank" rel="noreferrer" title="Baca Buku">
                                    {b.title}
                                  </a>
                                </h3>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* galeri foto */}
                <SectionTitle title="GALERI FOTO" to="/foto" more />
                <div className="jl-w-slider jl_full_feature_w">
                  <Slider items={2} xs={2} sm={2} md={2} lg={2} xl={2}>
                    {home.fotoHome.map((f) => (
                      <div className="item-slide jl_m_center_w jl_radus_e" key={f.id}>
                        <div className="slide-inner m-1">
                          <div className="card-mod jl_grid_w shadow-sm">
                            <div className="jl_img_box jl_radus_e">
                              <a className="pointer" onClick={() => openModal('foto', f)}>
                                <span className="jl_post_type_icon">
                                  <i className="jli-gallery" />
                                </span>
                                <img
                                  width="500"
                                  height="350"
                                  src={f.img}
                                  alt=""
                                  loading="lazy"
                                  className="attachment-sprasa_slider_grid_small size-sprasa_slider_grid_small wp-post-image"
                                  onError={imgFallback}
                                />
                              </a>
                            </div>
                            <span className="jl_post_meta pl-2">
                              <span className="post-date" style={{ color: '#305b90' }}>
                                {f.date}
                              </span>
                            </span>
                            <div className="video-text pl-2 pr-2 pb-2">
                              <h3>
                                <a className="pointer" onClick={() => openModal('foto', f)}>
                                  {f.title}
                                </a>
                              </h3>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              </div>

              {/* ------------------------- kolom kanan ------------------------ */}
              <div className="col-md-4 col-sm-12">
                <div className="theiaStickySidebar">
                  <div className="section-title">
                    <h1 className="text-uppercase">
                      <a href="#kepala" onClick={(e) => e.preventDefault()}>
                        Kepala Dinas
                      </a>
                    </h1>
                  </div>
                  <div className="card p-0 shadow-sm" style={{ marginBottom: 10 }}>
                    <div className="justify-content-between align-items-center text-center">
                      <a className="pointer" rel="nofollow" onClick={() => openModal('sambutan')}>
                        <img src={home.kepala.foto} className="img-fluid" style={{ maxHeight: 280 }} alt="Kepala Dinas" onError={imgFallback} />
                      </a>
                      <br />
                      <span
                        className="badge badge-light-primary profile-badge text-center pointer"
                        onClick={() => openModal('sambutan')}
                      >
                        {home.kepala.nama} <i className="fas fa-arrow-right" />
                      </span>
                    </div>
                  </div>

                  <SectionTitle title="TERPOPULER" />
                  {getPopular().map((n, i) => (
                    <NewsCard key={n.slug} item={n} variant="populer" rank={i + 1} />
                  ))}

                  <section className="home_section1">
                    <SectionTitle title="INFOGRAFIS" to="/infografis" />
                    <InfografisSlider list={home.infografisHome} />
                  </section>
                  <hr />

                  <PollWidget />

                  <AgendaWidget limit={5} detailed />
                  <hr />
                  <div className="card p-2" style={{ marginBottom: 1 }}>
                    <h3 className="title-card" dangerouslySetInnerHTML={{ __html: home.quote }} />
                  </div>

                  <div className="section-title home_section1">
                    <h1 className="text-uppercase">
                      <a href="https://goo.gl/maps/QVtSNqKmgkHTBUCN8" target="_blank" rel="noreferrer">
                        KANTOR KAMI
                      </a>
                    </h1>
                  </div>
                  <div className="map-responsive">
                    <iframe
                      title="Peta kantor"
                      src={home.mapSrc}
                      width="100%"
                      height="320"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Tautan terkait */}
      <section className="container home_section1 pt-3">
        <div className="row mb-3">
          <div className="jl-w-slider jl_full_feature_w mb-3" style={{ width: '100%' }}>
            <Slider items={4} xs={2} sm={2} md={4} lg={4} xl={4} speed={550}>
              {home.links.map((l) => (
                <div className="card p-0 m-2 shadow-sm" key={l.name}>
                  <div className="d-flex justify-content-center">
                    <center>
                      <a href={l.href} target="_blank" rel="noreferrer">
                        <img src={l.img} alt="" style={{ maxHeight: 47 }} onError={imgFallback} /> {l.name}
                      </a>
                    </center>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </>
  )
}
