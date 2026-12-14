import { ArrowDownRight, MapPin, MessageCircle } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Hero.css'

function Hero() {
  const { business, address, room, contact, images } = kosData

  return (
    <section id="beranda" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-pill">
            <MapPin size={14} aria-hidden="true" />
            <span>{address.area}</span>
          </div>

          <h1 className="hero-title">
            Hunian Nyaman, Praktis &amp; Strategis untuk Mahasiswa di Purwokerto
          </h1>

          <p className="hero-subtitle">
            {business.name} menghadirkan lingkungan kos yang tenang dan tertata dengan
            akses mudah menuju kampus, pusat kota, tempat makan, dan berbagai fasilitas
            umum di Purwokerto.
          </p>

          <div className="hero-actions">
            <a href="#kamar" className="btn btn--primary">
              <span>Lihat Informasi Kamar</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a
              href={contact.whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>

          <div className="hero-stats" aria-label="Ringkasan informasi kos">
            <div className="hero-stat-item">
              <span className="hero-stat-label">Kapasitas</span>
              <strong className="hero-stat-value">{room.totalRoomsLabel}</strong>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat-item">
              <span className="hero-stat-label">Tarif Tahunan</span>
              <strong className="hero-stat-value">{room.priceFullLabel}</strong>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat-item">
              <span className="hero-stat-label">Status Saat Ini</span>
              <strong className="hero-stat-value hero-stat-value--full">
                {room.availability}
              </strong>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img
              src={images.hero}
              alt="Ilustrasi bangunan dan suasana Bryna Kos Purwokerto"
              className="hero-image"
            />
            <div className="hero-floating-card">
              <span className="hero-floating-badge">Tipe {room.type}</span>
              <p className="hero-floating-text">{room.statusMessage}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
