import { getPengumuman } from '../services/api'
import { useUI } from '../context/UIContext'
import ListGroupPage, { ListItem } from '../components/ListGroupPage'

export default function Pengumuman() {
  const { openModal } = useUI()
  return (
    <ListGroupPage title="Pengumuman" heading="Daftar Pengumuman">
      {getPengumuman().map((p) => (
        <ListItem key={p.id} title={p.title} onClick={() => openModal('pengumuman', p)}>
          <i className="fas fa-user-alt" /> {p.author} | <i className="far fa-calendar-alt" /> {p.date} | <i className="far fa-eye" /> {p.views} kali
        </ListItem>
      ))}
    </ListGroupPage>
  )
}
