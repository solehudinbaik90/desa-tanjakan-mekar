export const site = {
  name: 'Website Tanjakan Mekar',
  alt: 'Tanjakan Mekar',
  logo: '/img/konfigurasi/logo/tm.png',
  icon: '/img/konfigurasi/icon/tm2.png',
  baseUrl: 'https://plus3.datagoe.com',
  description:
    'Desa Tanjakan Mekar adalah desa yang sejuk, aman, damai dan sentosa dan desa kami terus melakukan perbaikan demi kesejahteraan masyarakat.',
  developer: { name: 'Muhamad Soleh', url: 'https://desa-tanjakan-mekar.vercel.app/' },
  copyright: '© 2026 - Desa Tanjakan Mekar',
  online: 5,
  social: [
    { key: 'facebook', icon: 'jli-facebook', url: 'https://www.facebook.com/soleh.muhamad' },
    { key: 'twitter', icon: 'jli-twitter', url: 'https://x.com/msoleh19' },
    { key: 'instagram', icon: 'jli-instagram', url: 'https://instagram.com/msoleh321/' },
    { key: 'youtube', icon: 'jli-youtube', url: 'https://www.youtube.com/@solehudin-p9j' },
  ],
  footerLinks: [
    { label: 'Redaksi', to: '/page/redaksi' },
    { label: 'Syarat & Kondisi', to: '/page/syarat-dan-kondisi' },
    { label: 'Peta Situs', to: '/petasitus' },
  ],
}

// Menu utama desktop & mobile
export const mainMenu = [
  { label: 'HOME', to: '/', icon: 'fas fa-home' },
  {
    label: 'PROFIL',
    children: [
      { label: 'Visi dan Misi', to: '/page/visi-dan-misi', icon: 'far fa-clone' },
      { label: 'Struktur Organisasi', to: '/page/struktur-organisasi', icon: 'fa fa-users' },
      { label: 'Tugas Pokok dan Fungsi', to: '/page/tugas-pokok-dan-fungsi', icon: 'far fa-list-alt' },
      { label: 'Data Pegawai', to: '/pegawai', icon: 'fas fa-user-tie' },
    ],
  },
  { label: 'BERITA', to: '/berita' },
  {
    label: 'INFORMASI',
    children: [
      { label: 'Layanan', to: '/layanan', icon: 'fas fa-chalkboard-teacher' },
      { label: 'Pengumuman', to: '/pengumuman', icon: 'fas fa-bullhorn' },
      { label: 'Agenda', to: '/agenda', icon: 'far fa-calendar-check' },
      { label: 'Bank Data', to: '/bankdata', icon: 'fas fa-database' },
      { label: 'Produk Hukum', to: '/produkhukum', icon: 'fa fa-balance-scale' },
      { label: 'Infografis', to: '/infografis', icon: 'far fa-images' },
      { label: 'Transparansi Anggaran', to: '/transparansi', icon: 'fas fa-chart-pie' },
      {
        label: 'Informasi Berkala',
        icon: 'fas fa-expand',
        children: [
          { label: 'Daftar Informasi Publik', to: '/page/rpjpd', icon: 'fas fa-sticky-note' },
          { label: 'Rencana Strategis', to: '/page/rencana-strategis', icon: 'far fa-sticky-note' },
        ],
      },
    ],
  },
  {
    label: 'GALERI',
    children: [
      { label: 'Foto', to: '/foto', icon: 'far fa-image' },
      { label: 'Video', to: '/video', icon: 'fas fa-video' },
    ],
  },
  {
    label: 'INTERAKSI',
    children: [
      { label: 'Survei', to: '/survey', icon: 'far fa-check-square' },
      { label: 'Masukan Saran', to: '/masukansaran', icon: 'far fa-comments' },
      { label: 'Buku Tamu', to: '/bukutamu', icon: 'far fa-comment-alt' },
    ],
  },
  { label: 'E-BOOK', to: '/ebook', icon: 'mdi mdi-book-open-page-variant' },
]

// Menu scroll horizontal untuk tampilan mobile (di bawah header)
export const quickMenu = [
  { label: 'BERANDA', to: '/' },
  { label: 'PEGAWAI', to: '/pegawai' },
  { label: 'PROFIL DINAS', to: '/page/sejarah' },
  { label: 'TRANSPARANSI ANGGARAN', to: '/transparansi' },
]

// Halaman statis yang hanya ada link-nya di footer (tidak ada di bundle HTML)
export const extraPages = {
  redaksi: {
    slug: 'redaksi',
    title: 'Redaksi',
    author: 'MSoleh',
    date: 'Selasa, 25 Mei 2021',
    views: 120,
    img: '',
    content:
      '<p style="text-align: justify;"><b>Penanggung Jawab:</b> Kepala Dinas<br/><b>Pemimpin Redaksi:</b> MSoleh<br/><b>Redaktur:</b> Tim Redaksi Desa Tanjakan Mekar<br/><b>Alamat:</b> Kampung Jungkel Desa Tanjakan Mekar Rt.12/Rw.5 - Kecamatan Rajeg, Kabupaten Banten, Provinsi Banten<br/><b>Email:</b> solehudinz3692@gmail.com</p>',
  },
  'syarat-dan-kondisi': {
    slug: 'syarat-dan-kondisi',
    title: 'Syarat & Kondisi',
    author: 'MSoleh',
    date: 'Selasa, 25 Mei 2021',
    views: 98,
    img: '',
    content:
      '<p style="text-align: justify;">Dengan mengakses dan menggunakan situs ini, Anda dianggap telah membaca, memahami dan menyetujui syarat dan kondisi yang berlaku. Seluruh konten pada situs ini disediakan untuk keperluan informasi publik. Pengelola situs berhak mengubah isi dan ketentuan sewaktu-waktu tanpa pemberitahuan terlebih dahulu.</p><p style="text-align: justify;">Pengguna dilarang menyalahgunakan layanan interaksi (survei, masukan saran dan buku tamu) untuk konten yang mengandung unsur SARA, hoax, pornografi, spam maupun ujaran kebencian.</p>',
  },
}
