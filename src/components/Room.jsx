import {
  AlertCircle,
  AirVent,
  Archive,
  Bath,
  BedDouble,
  DoorClosed,
  Laptop,
  MessageCircle,
  Zap,
} from 'lucide-react'
import { kosData } from '../data/kosData'
import './Room.css'

const FACILITY_ICONS = {
  ac: AirVent,
  'kamar-mandi': Bath,
  kasur: BedDouble,
  lemari: Archive,
  meja: Laptop,
  listrik: Zap,
}

function Room() {
  const { room, contact } = kosData

  return (
    <section id="kamar" className="section section--cream room-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <DoorClosed size={14} aria-hidden="true" />
            Informasi Kamar
          </span>
          <h2 className="section-title">Kamar Tipe {room.type}</h2>
          <p className="section-subtitle">
            Dirancang untuk kenyamanan istirahat dan produktivitas mahasiswa dengan
            fasilitas kamar pribadi yang lengkap.
          </p>
        </div>

        <div className="room-card">
          <div className="room-media">
            <div className="room-status-ribbon" role="status" aria-live="polite">
              <span className="room-status-dot" aria-hidden="true" />
              Status Ketersediaan: {room.availability}
            </div>
            <img
              src={room.image}
              alt={room.imageAlt}
              className="room-image"
              loading="lazy"
            />
          </div>

          <div className="room-details">
            <div className="room-top-row">
              <div>
                <p className="room-type-label">Tipe Kamar</p>
                <h3 className="room-type-title">Kamar {room.type}</h3>
              </div>
              <span className="room-badge-full">{room.availability}</span>
            </div>

            <div className="room-metrics">
              <div className="room-metric">
                <span className="room-metric-label">Harga Sewa</span>
                <strong className="room-metric-value">{room.priceFullLabel}</strong>
              </div>
              <div className="room-metric">
                <span className="room-metric-label">Jumlah Kamar</span>
                <strong className="room-metric-value">{room.totalRoomsLabel}</strong>
              </div>
            </div>

            <div className="room-status-notice" role="note">
              <AlertCircle size={20} className="room-status-icon" aria-hidden="true" />
              <div>
                <p className="room-status-heading">Status: {room.availability}</p>
                <p className="room-status-text">{room.statusMessage}</p>
              </div>
            </div>

            <div className="room-facilities-block">
              <h4 className="room-facilities-heading">Fasilitas Kamar</h4>
              <ul className="room-facilities-list">
                {room.facilities.map((facility) => {
                  const IconComponent = FACILITY_ICONS[facility.id] || BedDouble
                  return (
                    <li key={facility.id} className="room-facility-item">
                      <span className="room-facility-icon" aria-hidden="true">
                        <IconComponent size={18} />
                      </span>
                      <div>
                        <span className="room-facility-name">{facility.name}</span>
                        <span className="room-facility-detail">{facility.detail}</span>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="room-actions">
              <a
                href={contact.whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary room-cta"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {room.ctaText}
              </a>
              <p className="room-cta-note">
                Hubungi {contact.person} melalui WhatsApp untuk informasi ketersediaan di
                periode berikutnya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Room
