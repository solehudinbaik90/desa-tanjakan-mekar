import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import PageLayout from '../layout/PageLayout'

export default function NotFound() {
  useDocumentTitle('Halaman tidak ditemukan')
  return (
    <PageLayout noSidebar>
      <div className="text-center py-5">
        <h1 style={{ fontSize: 96 }} className="text-primary">
          404
        </h1>
        <p>Halaman yang Anda cari tidak ditemukan.</p>
        <Link className="btn btn-primary" to="/">
          Kembali ke Beranda
        </Link>
      </div>
    </PageLayout>
  )
}
