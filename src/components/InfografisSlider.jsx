import Slider from './Slider'
import { useUI } from '../context/UIContext'
import { imgFallback } from '../services/utils'

/** Slider infografis (1 gambar per slide) dengan tombol unduh dan modal pratinjau */
export default function InfografisSlider({ list, dots = true }) {
  const { openModal } = useUI()
  return (
    <div className="jl-w-slider jl_full_feature_w mb-4">
      <Slider items={1} dots={dots}>
        {list.map((it) => (
          <div className="item-slide" key={it.id}>
            <div className="slide-inner">
              <div className="jl_grid_overlay jl_w_menu jl_clear_at">
                <div className="jl_grid_overlay_col">
                  <div className="jl_grid_verlay_wrap jl_radus_e">
                    <a className="pointer" onClick={() => openModal('info', it)}>
                      <div className="jl_f_img_bg" style={{ backgroundImage: `url('${it.img}')` }} />
                      <img src={it.img} alt="" style={{ display: 'none' }} onError={imgFallback} />
                    </a>
                    <a href={it.img} download target="_blank" rel="noreferrer">
                      <span className="jl_post_type_icon">
                        <i className="jli-gallery" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
