import { Navigate, useParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getArticleBody, getNewsBySlug } from '../services/api'
import PageLayout from '../layout/PageLayout'
import ArticleView from '../components/ArticleView'

/** Detail berita: /:slug dan /detail/:slug */
export default function Detail() {
  const { slug } = useParams()
  const item = getNewsBySlug(slug)
  useDocumentTitle(item?.title)
  if (!item) return <Navigate to="/404" replace />

  return (
    <PageLayout post sections={['populer', 'agenda', 'kategori']} kategoriTitle="Kategori">
      <ArticleView
        title={item.title}
        category={item.category}
        categoryTo={`/category/${item.categorySlug}`}
        author={item.author}
        authorRole={item.authorRole}
        date={item.date}
        views={item.views ?? 0}
        img={item.img}
        caption={item.caption}
        content={getArticleBody(item)}
        slug={item.slug}
      />
    </PageLayout>
  )
}
