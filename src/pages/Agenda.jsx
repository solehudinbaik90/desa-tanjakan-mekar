import { getAgenda } from '../services/api'
import { useUI } from '../context/UIContext'
import ListGroupPage, { ListItem } from '../components/ListGroupPage'

export default function Agenda() {
  const { openModal } = useUI()
  return (
    <ListGroupPage title="Agenda" heading="Daftar Agenda">
      {getAgenda().map((a) => (
        <ListItem key={a.id} title={a.title} onClick={() => openModal('agenda', a)}>
          <i className="far fa-calendar-alt" /> Dari : {a.dari} - Sampai : {a.sampai} <i className="fas fa-map-marker-alt" /> {a.tempat}
        </ListItem>
      ))}
    </ListGroupPage>
  )
}
