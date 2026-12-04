import { useParams, useSearchParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getCategory, getNews } from '../services/api'
import PageLayout from '../layout/PageLayout'
import NewsCard from '../components/NewsCard'
import Pagination from '../components/Pagination'

/** Berita per kategori: /category/:slug */
export default function Kategori() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const cat = getCategory(slug)
  const name = cat?.name || slug
  useDocumentTitle(`Kategori ${slug}`)
  const { items, pages, page } = getNews({ category: slug, page: Number(params.get('page_hal')) || 1 })

  return (
    <PageLayout sections={['kategori', 'infografis']} kategoriTitle="Kategori" activeCategory={slug}>
      <div className="section-title">
        <h1 className="d-flex justify-content-between">
          <a className="text-uppercase">Semua {name}</a>
          <span className="pr-2" style={{ fontSize: 14, paddingTop: 2 }} />
        </h1>
      </div>
      <div className="row mb-4">
        {items.length ? (
          items.map((n) => <NewsCard key={n.slug} item={n} variant="full" />)
        ) : (
          <div className="col-12">
            <div className="alert alert-light">Belum ada berita pada kategori ini.</div>
          </div>
        )}
      </div>
      <Pagination page={page} pages={pages} onChange={(p) => setParams({ page_hal: p })} />
    </PageLayout>
  )
}
