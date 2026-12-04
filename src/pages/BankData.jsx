import useDocumentTitle from '../hooks/useDocumentTitle'
import { getBankData } from '../services/api'
import { fileIcon } from '../services/utils'
import PageLayout from '../layout/PageLayout'
import InfoNote from '../components/InfoNote'

export default function BankData() {
  useDocumentTitle('Bank Data')
  return (
    <PageLayout sections={['kategori', 'infografis']}>
      <div className="section-title">
        <h1 className="text-uppercase">Bank Data</h1>
      </div>
      <InfoNote />
      <div className="table-responsive">
        <table className="table table-hover table-bordered">
          <thead>
            <tr>
              <th style={{ width: 50 }}>No</th>
              <th>Judul</th>
              <th>Tanggal</th>
              <th style={{ width: 90 }}>Unduh</th>
            </tr>
          </thead>
          <tbody>
            {getBankData().map((d) => (
              <tr key={d.no}>
                <td>
                  <span className="badge badge-primary">{d.no}</span>
                </td>
                <td>
                  <i className={fileIcon(d.file)} /> {d.title}
                </td>
                <td>{d.date}</td>
                <td>
                  <a className="btn btn-sm btn-success" href={d.file} target="_blank" rel="noreferrer" download>
                    <i className="fas fa-download" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  )
}
