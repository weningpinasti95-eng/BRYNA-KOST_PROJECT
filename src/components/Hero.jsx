import {
  ArrowDownRight,
  BedDouble,
  Car,
  MapPin,
  Phone,
  Wifi,
} from 'lucide-react'
import { kosData } from '../data/kosData'
import './Hero.css'

const FACILITY_LOOKUP = Object.fromEntries(
  kosData.generalFacilities.map((facility) => [facility.id, facility]),
)

function Hero() {
  const { business, address, room, images } = kosData

  const heroHighlights = [
    {
      id: 'total-kamar',
      icon: BedDouble,
      value: `${room.totalRooms} Total Kamar`,
      label: `Hunian Tipe ${room.type}`,
    },
    {
      id: 'wifi',
      icon: Wifi,
      value: FACILITY_LOOKUP.wifi?.name || 'Wi-Fi',
      label: 'Akses Internet',
    },
    {
      id: 'parkir',
      icon: Car,
      value: 'Area Parkir',
      label: 'Tertata & Aman',
    },
  ]

  return (
    <section id="beranda" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-pill">
            <MapPin size={14} aria-hidden="true" />
            <span>{address.area}</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            Temukan Hunian Nyaman untuk Masa Kuliahmu
          </h1>

          <p className="hero-subtitle">
            {business.name} hadir sebagai pilihan hunian praktis dan nyaman bagi
            mahasiswa di Purwokerto.
          </p>

          <div className="hero-actions">
            <a href="#tentang" className="btn btn--primary hero-cta-primary">
              <span>Jelajahi Kos</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a href="#kontak" className="btn btn--secondary hero-cta-secondary">
              <Phone size={17} aria-hidden="true" />
              <span>Hubungi Kami</span>
            </a>
          </div>

          <ul className="hero-highlights" aria-label="Keunggulan utama Bryna Kos">
            {heroHighlights.map((item) => {
              const IconComponent = item.icon
              return (
                <li key={item.id} className="hero-highlight-item">
                  <span className="hero-highlight-icon" aria-hidden="true">
                    <IconComponent size={19} />
                  </span>
                  <div className="hero-highlight-text">
                    <strong className="hero-highlight-value">{item.value}</strong>
                    <span className="hero-highlight-label">{item.label}</span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="hero-visual">
          <figure className="hero-image-card">
            <div className="hero-image-frame">
              <img
                src={images.hero || '/images/hero/placeholder.svg'}
                alt="Ilustrasi tampak depan bangunan dan lingkungan hunian Bryna Kos di Purwokerto"
                className="hero-image"
                width={800}
                height={600}
              />
            </div>

            <figcaption className="hero-caption-bar">
              <span className="hero-caption-badge">{business.name}</span>
              <span className="hero-caption-text">
                {business.city} &bull; Ilustrasi Lingkungan Hunian
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Hero
