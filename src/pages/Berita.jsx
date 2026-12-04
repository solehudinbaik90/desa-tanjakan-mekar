import { useSearchParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getNews } from '../services/api'
import PageLayout from '../layout/PageLayout'
import NewsCard from '../components/NewsCard'
import Pagination from '../components/Pagination'

/** Daftar semua berita dengan paginasi (?page_hal=n) */
export default function Berita() {
  useDocumentTitle('Berita')
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page_hal')) || 1
  const { items, pages, page: cur } = getNews({ page })

  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="d-flex justify-content-between">
          <a className="text-uppercase">Semua Berita</a>
          <span className="pr-2" style={{ fontSize: 14, paddingTop: 2 }} />
        </h1>
      </div>
      <div className="row mb-4">
        {items.map((n) => (
          <NewsCard key={n.slug} item={n} variant="full" />
        ))}
      </div>
      <Pagination page={cur} pages={pages} onChange={(p) => setParams({ page_hal: p })} />
    </PageLayout>
  )
}
