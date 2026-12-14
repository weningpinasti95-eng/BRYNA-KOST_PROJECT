import { Car, CheckCircle2, Sparkles, Wifi } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Facilities.css'

const GENERAL_FACILITY_ICONS = {
  wifi: Wifi,
  parkir: Car,
}

function Facilities() {
  const { generalFacilities, room, images } = kosData

  return (
    <section id="fasilitas" className="section section--beige facilities-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Fasilitas Hunian
          </span>
          <h2 className="section-title">Fasilitas Umum &amp; Penunjang</h2>
          <p className="section-subtitle">
            Mendukung kebutuhan tinggal sehari-hari dengan konektivitas internet dan
            area parkir yang praktis bagi penghuni.
          </p>
        </div>

        <div className="facilities-layout">
          <div className="facilities-cards">
            {generalFacilities.map((facility) => {
              const IconComponent = GENERAL_FACILITY_ICONS[facility.id] || Wifi
              return (
                <article key={facility.id} className="facility-card">
                  <div className="facility-card-icon" aria-hidden="true">
                    <IconComponent size={24} />
                  </div>
                  <div>
                    <h3 className="facility-card-title">{facility.name}</h3>
                    <p className="facility-card-desc">{facility.description}</p>
                  </div>
                </article>
              )
            })}

            <div className="facility-summary-box">
              <h3 className="facility-summary-title">
                Termasuk di Setiap Kamar Tipe {room.type}
              </h3>
              <ul className="facility-summary-grid">
                {room.facilities.map((item) => (
                  <li key={item.id} className="facility-summary-item">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="facilities-visual">
            <div className="facilities-image-frame">
              <img
                src={images.facilities}
                alt="Ilustrasi fasilitas umum Wi-Fi dan area parkir Bryna Kos"
                className="facilities-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Facilities
