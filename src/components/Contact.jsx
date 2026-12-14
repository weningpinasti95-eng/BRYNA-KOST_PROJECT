import { useEffect, useRef, useState } from 'react'
import { Check, Copy, MapPin, MessageCircle, Phone, User } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Contact.css'

function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)
  const { contact, address, room } = kosData

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(contact.whatsappDisplay)
      setCopied(true)
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
      timerRef.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="kontak"
      className="section section--white contact-section"
      aria-labelledby="kontak-heading"
    >
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-intro">
            <span className="section-eyebrow">
              <MessageCircle size={14} aria-hidden="true" />
              Kontak Pengelola
            </span>
            <h2 id="kontak-heading" className="section-title">
              Masih Ingin Mengenal Bryna Kos?
            </h2>
            <p className="contact-lead">
              Hubungi kami untuk mendapatkan informasi lebih lanjut mengenai Bryna Kos.
            </p>
            <p className="contact-status-note">
              Informasi kamar: Seluruh {room.totalRoomsLabel} tipe {room.type}{' '}
              berstatus <strong>{room.availability}</strong> ({room.statusMessage})
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <User size={18} />
                </span>
                <div className="contact-info-content">
                  <span className="contact-info-label">Narahubung</span>
                  <strong className="contact-info-value">
                    {contact.person} &middot; {contact.role}
                  </strong>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div className="contact-info-content">
                  <span className="contact-info-label">WhatsApp</span>
                  <a
                    href={contact.whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-value contact-info-link"
                  >
                    {contact.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className="contact-info-content">
                  <span className="contact-info-label">Alamat</span>
                  <address className="contact-info-address">{address.full}</address>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={contact.whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary contact-wa-btn"
                aria-label={`Hubungi ${contact.person} via WhatsApp di ${contact.whatsappDisplay}`}
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Hubungi via WhatsApp</span>
              </a>

              <button
                type="button"
                className="btn btn--secondary contact-copy-btn"
                onClick={handleCopyPhone}
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={17} aria-hidden="true" />
                    <span>Nomor Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy size={17} aria-hidden="true" />
                    <span>Salin Nomor</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
