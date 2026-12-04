import { useSearchParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { searchAll } from '../services/api'
import PageLayout from '../layout/PageLayout'
import NewsCard from '../components/NewsCard'

/** Hasil pencarian: /cari?keyword=... */
export default function Cari() {
  const [params] = useSearchParams()
  const keyword = params.get('keyword') || ''
  useDocumentTitle(`Pencarian: ${keyword}`)
  const results = searchAll(keyword)

  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="text-uppercase">Hasil Pencarian: “{keyword}”</h1>
      </div>
      <div className="row mb-4">
        {results.length ? (
          results.map((n) => <NewsCard key={n.slug} item={n} variant="full" />)
        ) : (
          <div className="col-12">
            <div className="alert alert-light">Tidak ada berita yang cocok dengan kata kunci tersebut.</div>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
