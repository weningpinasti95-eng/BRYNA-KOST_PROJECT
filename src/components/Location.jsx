import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Location.css'

function Location() {
  const { address, business } = kosData

  return (
    <section
      id="lokasi"
      className="section section--beige location-section"
      aria-labelledby="lokasi-heading"
    >
      <div className="container">
        <div className="location-grid">
          <div className="location-info">
            <span className="section-eyebrow">
              <MapPin size={14} aria-hidden="true" />
              Lokasi Strategis
            </span>
            <h2 id="lokasi-heading" className="section-title">
              Alamat &amp; Akses Sekitar
            </h2>

            <div className="location-address-card">
              <span className="location-address-badge">
                <MapPin size={16} aria-hidden="true" />
                <span>Alamat Lengkap</span>
              </span>
              <address className="location-address">{address.full}</address>
            </div>

            <ul className="location-access-list" aria-label="Keunggulan akses lokasi">
              {address.accessPoints.map((point) => (
                <li key={point.label} className="location-access-item">
                  <span className="location-access-icon" aria-hidden="true">
                    <Navigation size={16} />
                  </span>
                  <div className="location-access-body">
                    <strong className="location-access-title">{point.label}</strong>
                    <span className="location-access-note">{point.note}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="location-actions">
              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary location-action-btn"
                aria-label={`Lihat lokasi ${business.name} di Google Maps (buka tab baru)`}
              >
                <MapPin size={17} aria-hidden="true" />
                <span>Lihat Lokasi</span>
              </a>

              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary location-action-btn"
                aria-label={`Buka Google Maps untuk rute menuju ${business.name} (buka tab baru)`}
              >
                <span>Buka Google Maps</span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="location-map-card">
            <div className="location-map-frame">
              <iframe
                title={`Peta lokasi ${business.name} di ${address.area}`}
                src={address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="location-map-caption">
              <span className="location-map-area">
                <MapPin size={14} aria-hidden="true" />
                <span>{address.area}</span>
              </span>
              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-map-link"
              >
                Petunjuk Arah
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location
