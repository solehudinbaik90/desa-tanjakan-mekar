import { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getProdukHukum } from '../services/api'
import { fileIcon } from '../services/utils'
import PageLayout from '../layout/PageLayout'
import InfoNote from '../components/InfoNote'

/** Produk hukum: akordion per kelompok */
export default function ProdukHukum() {
  useDocumentTitle('Produk Hukum')
  const groups = getProdukHukum()
  const [open, setOpen] = useState(0)

  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="text-uppercase">Produk Hukum</h1>
      </div>
      <InfoNote />
      <div id="accordionProduk">
        {groups.map((g, i) => (
          <div className="card mb-2" key={g.title}>
            <div className="card-header pointer" onClick={() => setOpen(open === i ? -1 : i)}>
              <b>{g.title}</b>
              <i className={`float-right fas fa-chevron-${open === i ? 'up' : 'down'}`} />
            </div>
            {open === i && (
              <ul className="list-group list-group-flush">
                {g.items.map((it, j) => (
                  <li key={j} className="list-group-item" style={{ listStyle: 'none' }}>
                    {it.title && <div className="font-weight-bold mb-1">{it.title}</div>}
                    {it.docs.map((d) => (
                      <div key={d.file}>
                        <a href={d.file} target="_blank" rel="noreferrer">
                          <i className={fileIcon(d.file)} /> {d.title}
                        </a>
                      </div>
                    ))}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
