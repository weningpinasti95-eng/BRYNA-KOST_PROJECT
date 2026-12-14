import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Location.css'

function Location() {
  const { address, business } = kosData

  return (
    <section id="lokasi" className="section section--beige location-section">
      <div className="container">
        <div className="location-grid">
          <div className="location-info">
            <span className="section-eyebrow">
              <MapPin size={14} aria-hidden="true" />
              Lokasi Strategis
            </span>
            <h2 className="section-title">Alamat &amp; Akses Sekitar</h2>
            <p className="location-address">{address.full}</p>

            <ul className="location-access-list">
              {address.accessPoints.map((point) => (
                <li key={point.label} className="location-access-item">
                  <span className="location-access-icon" aria-hidden="true">
                    <Navigation size={16} />
                  </span>
                  <div>
                    <strong className="location-access-title">{point.label}</strong>
                    <span className="location-access-note">{point.note}</span>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary location-map-cta"
            >
              <span>Buka di Google Maps</span>
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="location-map-card">
            <div className="location-map-frame">
              <iframe
                title={`Peta lokasi ${business.name}`}
                src={address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="location-map-caption">
              <span>{address.area}</span>
              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-map-link"
              >
                Lihat rute di Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location
