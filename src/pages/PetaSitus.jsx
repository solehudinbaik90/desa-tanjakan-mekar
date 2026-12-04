import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { mainMenu } from '../data'
import PageLayout from '../layout/PageLayout'

function Tree({ items }) {
  return (
    <ul>
      {items.map((m) => (
        <li key={m.label}>
          {m.to ? <Link to={m.to}>{m.label}</Link> : <b>{m.label}</b>}
          {m.children && <Tree items={m.children} />}
        </li>
      ))}
    </ul>
  )
}

export default function PetaSitus() {
  useDocumentTitle('Peta Situs')
  return (
    <PageLayout sections={['kategori']}>
      <div className="section-title">
        <h1 className="text-uppercase">Peta Situs</h1>
      </div>
      <Tree items={mainMenu} />
    </PageLayout>
  )
}
