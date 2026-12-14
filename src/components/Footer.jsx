import { ExternalLink, Home, MessageCircle } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Footer.css'

function Footer() {
  const { business, address, contact, navigation } = kosData
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#beranda" className="footer-brand">
            <span className="footer-brand-icon" aria-hidden="true">
              <Home size={18} />
            </span>
            <span>{business.name}</span>
          </a>
          <p className="footer-desc">
            Hunian mahasiswa yang nyaman, praktis, dan strategis di kawasan Ledug,
            Kembaran, Purwokerto, Jawa Tengah.
          </p>
        </div>

        <div>
          <h3 className="footer-heading">Navigasi</h3>
          <ul className="footer-links">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="footer-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Alamat &amp; Kontak</h3>
          <p className="footer-address">{address.full}</p>
          <p className="footer-contact-line">
            Pengelola: <strong>{contact.person}</strong> ({contact.whatsappDisplay})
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
