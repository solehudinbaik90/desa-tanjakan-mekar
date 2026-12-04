// Lapisan "API" lokal. Semua fungsi mengembalikan data dari folder /data
// dan dapat diganti dengan fetch() ke backend sungguhan tanpa mengubah komponen.
import {
  news, categories, populer, home, pegawai, layanan, pengumuman, agenda, bankdata, produkhukum,
  albums, videos, infografis, ebooks, pages, survey, masukan, bidang, transparansi, extraPages,
} from '../data'
import { read, write, push } from './storage'
import { stripHtml } from './utils'

const delay = (v, ms = 0) => new Promise((r) => setTimeout(() => r(v), ms))

/* ------------------------------- Berita ------------------------------- */
export const PER_PAGE = 5

export function getNews({ category, keyword, page = 1, perPage = PER_PAGE } = {}) {
  let list = news
  if (category) list = list.filter((n) => n.categorySlug === category)
  if (keyword) {
    const k = keyword.toLowerCase()
    list = list.filter(
      (n) => n.title.toLowerCase().includes(k) || (n.excerpt || '').toLowerCase().includes(k),
    )
  }
  const total = list.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const cur = Math.min(Math.max(1, page), pages)
  return { items: list.slice((cur - 1) * perPage, cur * perPage), total, pages, page: cur }
}

export const getNewsBySlug = (slug) => news.find((n) => n.slug === slug)
export const getLatestNews = (n = 6) => news.slice(0, n)
export const getNewsByCategory = (slug, n = 4) => news.filter((x) => x.categorySlug === slug).slice(0, n)
export const getPopular = () => populer.map((s) => news.find((n) => n.slug === s)).filter(Boolean)
export const getCategories = () => categories
export const getCategory = (slug) => categories.find((c) => c.slug === slug)
export const getNewsByAuthor = (name) => news.filter((n) => n.author === name)

export function getArticleBody(item) {
  if (!item) return ''
  if (item.content) return item.content
  return `<p style="text-align: justify;">${item.excerpt || ''}</p>`
}

/* ------------------------------ Halaman -------------------------------- */
export const getPage = (slug) => pages[slug] || extraPages[slug]

/* ------------------------------ Beranda -------------------------------- */
export const getHome = () => home

/* ------------------------------ Daftar --------------------------------- */
export const getPegawai = () => pegawai
export const getPegawaiById = (id) => pegawai.find((p) => p.id === Number(id))
export const getLayanan = () => layanan
export const getPengumuman = () => pengumuman
export const getAgenda = () => agenda
export const getBankData = () => bankdata
export const getProdukHukum = () => produkhukum
export const getAlbums = () => albums
export const getAlbum = (id) => albums.find((a) => a.id === Number(id))
export const getVideos = () => videos
export const getInfografis = () => infografis
export const getEbooks = () => ebooks
export const getSurvey = () => survey
export const getBidang = () => bidang
export const getTransparansi = () => transparansi

/** Foto pada sebuah album (berdasarkan nama album di galeri beranda) */
export function getAlbumPhotos(albumTitle) {
  const t = (albumTitle || '').toLowerCase()
  return (home.fotoHome || []).filter((f) => f.album.toLowerCase() === t)
}

/* ------------------------------ Pencarian ------------------------------- */
export function searchAll(keyword = '') {
  const k = keyword.trim().toLowerCase()
  if (!k) return []
  return news.filter(
    (n) =>
      n.title.toLowerCase().includes(k) ||
      (n.excerpt || '').toLowerCase().includes(k) ||
      stripHtml(n.content || '').toLowerCase().includes(k),
  )
}

/* ------------------------- Poling / Jajak Pendapat ----------------------- */
const POLL_KEY = 'poll-votes'
const POLL_SEED = { 2: 12, 3: 7, 4: 3, 6: 1 }

export function getPollResults() {
  const votes = read(POLL_KEY, POLL_SEED)
  const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1
  return home.poll.options.map((o) => ({
    ...o,
    votes: votes[o.id] || 0,
    percent: Math.round(((votes[o.id] || 0) / total) * 100),
  }))
}

export function hasVoted() {
  return !!read('poll-voted', false)
}

export function votePoll(optionId) {
  const votes = read(POLL_KEY, POLL_SEED)
  votes[optionId] = (votes[optionId] || 0) + 1
  write(POLL_KEY, votes)
  write('poll-voted', true)
  return delay(getPollResults(), 200)
}

/* ------------------------------ Form ----------------------------------- */
// Pesan baru dimoderasi dahulu (seperti situs asli) sehingga tidak langsung tampil
export const getMasukan = () => masukan.items

export function submitMasukan(data) {
  push('masukan-baru', {
    nama: data.nama,
    jenis: data.jenis,
    date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
    pesan: data.pesan,
    balasan: '',
    status: 'menunggu-moderasi',
  })
  return delay({ ok: true }, 300)
}

export function submitBukuTamu(data) {
  push('buku-tamu', { ...data, createdAt: new Date().toISOString() })
  return delay({ ok: true }, 300)
}

export function submitSurvey(data) {
  push('survey-jawaban', { ...data, createdAt: new Date().toISOString() })
  return delay({ ok: true }, 300)
}
