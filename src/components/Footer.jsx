import { ExternalLink, Home, MapPin, MessageCircle, Phone } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Footer.css'

const FOOTER_NAV_ITEMS = kosData.navigation
  .filter((item) => item.href !== '#kontak')
  .map((item) =>
    item.href === '#tata-tertib' ? { ...item, label: 'Peraturan' } : item,
  )

function Footer() {
  const { business, address, contact } = kosData
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#beranda" className="footer-brand">
            <span className="footer-brand-icon" aria-hidden="true">
              <Home size={18} />
            </span>
            <span className="footer-brand-name">
              <strong>{business.name}</strong>
              <small>{business.city}</small>
            </span>
          </a>
          <p className="footer-desc">
            Hunian mahasiswa yang nyaman, praktis, dan strategis dengan akses mudah
            ke area kampus, pusat kota, serta fasilitas umum di Purwokerto.
          </p>
        </div>

        <nav className="footer-nav-col" aria-label="Navigasi cepat">
          <h2 className="footer-heading">Navigasi</h2>
          <ul className="footer-links">
            {FOOTER_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="footer-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contact-col">
          <h2 className="footer-heading">Alamat &amp; Kontak</h2>
          <address className="footer-address">
            <MapPin size={15} className="footer-inline-icon" aria-hidden="true" />
            <span>{address.full}</span>
          </address>

          <p className="footer-contact-line">
            <Phone size={15} className="footer-inline-icon" aria-hidden="true" />
            <span>
              {contact.person} &middot;{' '}
              <a
                href={contact.whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-wa-link"
              >
                {contact.whatsappDisplay}
              </a>
            </span>
          </p>

          <div className="footer-cta-links">
            <a
              href={contact.whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-pill-link"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-pill-link"
            >
              <span>Google Maps</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">
          &copy; {currentYear} {business.name} Purwokerto. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  )
}

export default Footer
