import { useParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getNewsByAuthor } from '../services/api'
import PageLayout from '../layout/PageLayout'
import NewsCard from '../components/NewsCard'

/** Berita berdasarkan penulis: /author/:id/:name */
export default function Penulis() {
  const { name } = useParams()
  const author = decodeURIComponent(name || '')
  useDocumentTitle(`Penulis ${author}`)
  const list = getNewsByAuthor(author)

  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="text-uppercase">Penulis: {author}</h1>
      </div>
      <div className="row mb-4">
        {list.map((n) => (
          <NewsCard key={n.slug} item={n} variant="full" />
        ))}
      </div>
    </PageLayout>
  )
}
