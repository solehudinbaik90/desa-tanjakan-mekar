import Slider from './Slider'
import { useUI } from '../context/UIContext'
import { getPegawaiById } from '../services/api'
import { imgFallback } from '../services/utils'

/** Slider foto pegawai di beranda; klik foto membuka detail */
export default function PegawaiSlider({ list }) {
  const { openModal } = useUI()
  return (
    <div className="jl-w-slider jl_full_feature_w mb-4">
      <Slider items={4} xs={2} sm={3} md={4} lg={4} xl={4} speed={550}>
        {list.map((p) => (
          <div className="item-slide jl_radus_e text-center" key={p.id}>
            <div className="pegawai-card shadow-sm bg-white p-2 mx-1">
              <div className="pegawai-avatar-wrapper">
                <img
                  onClick={() => openModal('pegawai', getPegawaiById(p.id) || p)}
                  src={p.foto}
                  alt={p.nama}
                  className="pointer"
                  onError={imgFallback}
                />
              </div>
              <div className="pegawai-nama fw-bold mt-2">
                <b>{p.nama}</b>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
