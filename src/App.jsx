import { Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import Berita from './pages/Berita'
import Kategori from './pages/Kategori'
import Cari from './pages/Cari'
import Penulis from './pages/Penulis'
import Detail from './pages/Detail'
import StaticPage from './pages/StaticPage'
import Pegawai from './pages/Pegawai'
import Layanan from './pages/Layanan'
import Pengumuman from './pages/Pengumuman'
import Agenda from './pages/Agenda'
import BankData from './pages/BankData'
import ProdukHukum from './pages/ProdukHukum'
import Infografis from './pages/Infografis'
import Transparansi from './pages/Transparansi'
import Foto from './pages/Foto'
import FotoDetail from './pages/FotoDetail'
import Video from './pages/Video'
import Survey from './pages/Survey'
import MasukanSaran from './pages/MasukanSaran'
import BukuTamu from './pages/BukuTamu'
import Ebook from './pages/Ebook'
import PetaSitus from './pages/PetaSitus'
import NotFound from './pages/NotFound'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="berita" element={<Berita />} />
        <Route path="category/:slug" element={<Kategori />} />
        <Route path="cari" element={<Cari />} />
        <Route path="author/:id/:name" element={<Penulis />} />
        <Route path="detail/:slug" element={<Detail />} />
        <Route path="page/:slug" element={<StaticPage />} />
        <Route path="pegawai" element={<Pegawai />} />
        <Route path="layanan" element={<Layanan />} />
        <Route path="pengumuman" element={<Pengumuman />} />
        <Route path="agenda" element={<Agenda />} />
        <Route path="bankdata" element={<BankData />} />
        <Route path="produkhukum" element={<ProdukHukum />} />
        <Route path="infografis" element={<Infografis />} />
        <Route path="transparansi" element={<Transparansi />} />
        <Route path="foto" element={<Foto />} />
        <Route path="foto/detail/:id" element={<FotoDetail />} />
        <Route path="video" element={<Video />} />
        <Route path="survey" element={<Survey />} />
        <Route path="masukansaran" element={<MasukanSaran />} />
        <Route path="bukutamu" element={<BukuTamu />} />
        <Route path="ebook" element={<Ebook />} />
        <Route path="petasitus" element={<PetaSitus />} />
        <Route path="404" element={<NotFound />} />
        <Route path=":slug" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
