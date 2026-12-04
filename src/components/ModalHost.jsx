import { useUI } from '../context/UIContext'
import { getHome } from '../services/api'
import { imgFallback } from '../services/utils'
import Modal from './Modal'
import ContentHtml from './ContentHtml'

const Meta = ({ rows }) => (
  <table className="table table-sm table-borderless mb-2">
    <tbody>
      {rows
        .filter(([, v]) => v !== undefined && v !== '' && v !== null)
        .map(([k, v]) => (
          <tr key={k}>
            <td style={{ width: 130 }} className="text-muted">
              {k}
            </td>
            <td>: {v}</td>
          </tr>
        ))}
    </tbody>
  </table>
)

const Placeholder = () => (
  <p className="text-muted" style={{ fontSize: 13 }}>
    Isi lengkap pada situs asli dimuat dari server CMS. Tambahkan field <code>isi</code> pada file data
    terkait untuk menampilkannya di sini.
  </p>
)

/** Menampilkan modal detail sesuai jenis (pengumuman, pegawai, agenda, layanan, foto, infografis, ebook, sambutan) */
export default function ModalHost() {
  const { modal, closeModal } = useUI()
  if (!modal) return null
  const { type, data } = modal

  switch (type) {
    case 'sambutan': {
      const k = getHome().kepala
      return (
        <Modal title="Sambutan Kepala Dinas" onClose={closeModal}>
          <ContentHtml html={k.sambutan.replace(/^<div class="modal-body">|<\/div>$/g, '')} />
        </Modal>
      )
    }
    case 'pengumuman':
      return (
        <Modal title={data.title} onClose={closeModal}>
          <Meta rows={[['Penulis', data.author], ['Tanggal', data.date], ['Dilihat', data.views ? `${data.views} kali` : '']]} />
          <hr />
          {data.isi ? <ContentHtml html={data.isi} /> : <Placeholder />}
        </Modal>
      )
    case 'layanan':
      return (
        <Modal title={data.title} onClose={closeModal}>
          <Meta rows={[['Penulis', data.author], ['Tanggal', data.date], ['Dilihat', data.views ? `${data.views} kali` : '']]} />
          <hr />
          {data.isi ? <ContentHtml html={data.isi} /> : <Placeholder />}
        </Modal>
      )
    case 'agenda':
      return (
        <Modal title={data.title} onClose={closeModal}>
          <Meta rows={[['Dari', data.dari], ['Sampai', data.sampai], ['Tempat', data.tempat]]} />
          <hr />
          {data.isi ? <ContentHtml html={data.isi} /> : <Placeholder />}
        </Modal>
      )
    case 'pegawai':
      return (
        <Modal title="Detail Pegawai" onClose={closeModal} size="md">
          <div className="text-center mb-3">
            <img
              src={data.foto}
              alt={data.nama}
              className="rounded-circle img-fluid"
              style={{ width: 160 }}
              onError={imgFallback}
            />
          </div>
          <Meta rows={[['Nama', data.nama], ['Jabatan', data.jabatan], ['NIP', data.nip], ['Telepon', data.telp], ['Alamat', data.alamat]]} />
        </Modal>
      )
    case 'foto':
      return (
        <Modal title={data.title} onClose={closeModal}>
          <img src={data.img} alt={data.title} className="img-fluid w-100" onError={imgFallback} />
          <p className="mt-2 mb-0 text-muted" style={{ fontSize: 13 }}>
            Album: {data.album} {data.date ? `| ${data.date}` : ''}
          </p>
        </Modal>
      )
    case 'info':
      return (
        <Modal title={data.title || 'Infografis'} onClose={closeModal}>
          <img src={data.img} alt={data.title} className="img-fluid w-100" onError={imgFallback} />
          <div className="mt-2">
            <a className="btn btn-primary btn-sm" href={data.img} download target="_blank" rel="noreferrer">
              <i className="fas fa-download" /> Unduh
            </a>
          </div>
        </Modal>
      )
    case 'ebook':
      return (
        <Modal title={data.title || 'E-Book'} onClose={closeModal} size="md">
          <div className="text-center">
            <img src={data.thumb} alt={data.title} className="img-fluid mb-3" style={{ maxHeight: 360 }} onError={imgFallback} />
            <p className="mb-2">
              Kategori: <b>{data.category}</b>
            </p>
            <a className="btn btn-success btn-sm" href={data.pdf} target="_blank" rel="noreferrer">
              Baca Buku <i className="mdi mdi-arrow-right" />
            </a>
          </div>
        </Modal>
      )
    default:
      return null
  }
}
