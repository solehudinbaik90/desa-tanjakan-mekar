// Fungsi bantu umum

export const FALLBACK_IMG = '/img/konfigurasi/logo/p3.png'

/** onError handler untuk <img>: ganti ke gambar cadangan sekali saja */
export function imgFallback(e) {
  const el = e.currentTarget
  if (el.dataset.fallback) return
  el.dataset.fallback = '1'
  el.src = FALLBACK_IMG
}

/** Ubah url relatif 'public/img/...' atau absolut situs asli menjadi path lokal bila memungkinkan */
export function assetUrl(src = '') {
  if (!src) return ''
  return src.replace(/^https?:\/\/plus3\.datagoe\.com\/public\//, '/')
}

const BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

/** Format tanggal Indonesia: "Rabu, 11 Maret 2026" */
export function formatTanggal(date = new Date(), withDay = true) {
  const d = new Date(date)
  const tgl = `${String(d.getDate()).padStart(2, '0')} ${BULAN[d.getMonth()]} ${d.getFullYear()}`
  return withDay ? `${HARI[d.getDay()]}, ${tgl}` : tgl
}

export const formatAngka = (n) => new Intl.NumberFormat('id-ID').format(n ?? 0)

export function slugify(str = '') {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** Potong teks dengan elipsis */
export function truncate(str = '', max = 160) {
  const s = str.replace(/\s+/g, ' ').trim()
  return s.length > max ? `${s.slice(0, max).trim()}...` : s
}

/** Ambil teks polos dari string HTML */
export function stripHtml(html = '') {
  const el = document.createElement('div')
  el.innerHTML = html
  return (el.textContent || '').replace(/\s+/g, ' ').trim()
}

/** Ikon file berdasarkan ekstensi (untuk daftar unduhan) */
export function fileIcon(url = '') {
  const ext = url.split('.').pop().toLowerCase()
  if (['pdf'].includes(ext)) return 'fa fa-file-pdf-o'
  if (['xls', 'xlsx', 'csv'].includes(ext)) return 'fa fa-file-excel-o'
  if (['doc', 'docx'].includes(ext)) return 'fa fa-file-word-o'
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) return 'fa fa-file-image-o'
  return 'fa fa-file'
}

export const cx = (...c) => c.filter(Boolean).join(' ')
