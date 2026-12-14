import { MapPin, Sparkles, GraduationCap, Compass, Home } from 'lucide-react'
import { kosData } from '../data/kosData'
import './About.css'

const HIGHLIGHT_ICONS = {
  mahasiswa: GraduationCap,
  strategis: Compass,
  praktis: Home,
}

function About() {
  const { business, address, images } = kosData

  return (
    <section id="tentang" className="section section--white about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <div className="about-image-frame">
              <img
                src={images.about}
                alt="Lingkungan dan suasana hunian Bryna Kos di Purwokerto"
                className="about-image"
                loading="lazy"
              />
            </div>
            <div className="about-address-card">
              <div className="about-address-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <p className="about-address-label">Alamat Lengkap</p>
                <p className="about-address-text">{address.full}</p>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="section-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Tentang Kami
            </span>
            <h2 className="section-title">
              Hunian Nyaman untuk Mahasiswa di Purwokerto
            </h2>
            <p className="about-description">{business.description}</p>

            <div className="about-highlights">
              {business.highlights.map((item) => {
                const IconComponent = HIGHLIGHT_ICONS[item.id] || Home
                return (
                  <article key={item.id} className="about-highlight-card">
                    <div className="about-highlight-icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </div>
                    <div>
                      <h3 className="about-highlight-title">{item.title}</h3>
                      <p className="about-highlight-desc">{item.description}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
