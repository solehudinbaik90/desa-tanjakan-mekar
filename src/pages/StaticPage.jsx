import { Navigate, useParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getPage } from '../services/api'
import PageLayout from '../layout/PageLayout'
import ArticleView from '../components/ArticleView'

/** Halaman statis (profil, visi misi, dst): /page/:slug */
export default function StaticPage() {
  const { slug } = useParams()
  const page = getPage(slug)
  useDocumentTitle(page?.title)
  if (!page) return <Navigate to="/404" replace />

  return (
    <PageLayout post sections={['populer', 'agenda', 'infografis']}>
      <ArticleView
        title={page.title}
        category="Page"
        author={page.author}
        date={page.date}
        views={page.views}
        img={page.img}
        content={page.content}
        slug={`page/${page.slug}`}
        showAuthorAvatar
      />
    </PageLayout>
  )
}
