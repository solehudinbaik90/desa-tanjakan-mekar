import { getLayanan } from '../services/api'
import { useUI } from '../context/UIContext'
import ListGroupPage, { ListItem } from '../components/ListGroupPage'

export default function Layanan() {
  const { openModal } = useUI()
  return (
    <ListGroupPage title="Layanan" heading="Daftar Layanan Kami">
      {getLayanan().map((l) => (
        <ListItem key={l.id} title={l.title} onClick={() => openModal('layanan', l)}>
          <i className="fas fa-user-alt" /> {l.author} | <i className="far fa-calendar-alt" /> {l.date} | <i className="far fa-eye" /> {l.views} kali
        </ListItem>
      ))}
    </ListGroupPage>
  )
}
