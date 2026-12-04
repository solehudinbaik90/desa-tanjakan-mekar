import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import NewsCard from '../components/NewsCard'
import AgendaWidget from '../components/AgendaWidget'
import InfografisSlider from '../components/InfografisSlider'
import { getCategories, getInfografis, getPopular } from '../services/api'

/**
 * Sidebar kanan. sections: urutan blok yang tampil,
 * pilihan: 'kategori' | 'infografis' | 'populer' | 'agenda'
 */
export default function Sidebar({ sections = ['kategori', 'infografis'], kategoriTitle = 'Kategori Berita', activeCategory }) {
  return (
    <>
      {sections.map((s) => {
        if (s === 'kategori')
          return (
            <div id="sidebar-post" key={s}>
              <SectionTitle title={kategoriTitle} to="/berita" className="text-uppercase" />
              <div className="widgetx list-news">
                <div className="widget-body">
                  {getCategories().map((c) => (
                    <div className="post-content" key={c.slug}>
                      <div className="list-group m-1">
                        <div className={`list-group-item list-group-item-action ${activeCategory === c.slug ? 'active' : ''}`}>
                          <div className="row no-gutters">
                            <div className="media">
                              <div className="media-body">
                                <i className="fas fa-folder ml-0 text-warning" />{' '}
                                <Link className="newsrow__title" to={`/category/${c.slug}`}>
                                  {c.name}{' '}
                                </Link>
                                <a className="text-danger" title="Jumlah berita">
                                  ({c.count})
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        if (s === 'infografis')
          return (
            <div key={s}>
              <SectionTitle title="INFOGRAFIS" to="/infografis" className="home_section1 text-uppercase" />
              <InfografisSlider list={getInfografis().slice(0, 6)} />
            </div>
          )
        if (s === 'populer')
          return (
            <div key={s}>
              <SectionTitle title="TERPOPULER" />
              {getPopular().map((n, i) => (
                <NewsCard key={n.slug} item={n} variant="populer" rank={i + 1} />
              ))}
            </div>
          )
        if (s === 'agenda')
          return (
            <div key={s} className="home_section1">
              <AgendaWidget limit={4} />
            </div>
          )
        return null
      })}
    </>
  )
}
