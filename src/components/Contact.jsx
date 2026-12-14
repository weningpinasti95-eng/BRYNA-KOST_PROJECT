import { useState } from 'react'
import { Check, Copy, MapPin, MessageCircle, Phone, User } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Contact.css'

function Contact() {
  const [copied, setCopied] = useState(false)
  const { contact, address, room } = kosData

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(contact.whatsappDisplay)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="kontak" className="section section--white contact-section">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-intro">
            <span className="section-eyebrow">
              <MessageCircle size={14} aria-hidden="true" />
              Kontak Pengelola
            </span>
            <h2 className="section-title">Hubungi Kami</h2>
            <p className="contact-lead">
              Ingin menanyakan informasi seputar Bryna Kos atau jadwal ketersediaan
              kamar selanjutnya? Silakan hubungi pengelola kami melalui WhatsApp.
            </p>
            <p className="contact-status-note">
              Catatan: Saat ini seluruh {room.totalRoomsLabel} tipe {room.type}{' '}
              berstatus <strong>{room.availability}</strong> ({room.statusMessage})
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <User size={18} />
                </span>
                <div>
                  <span className="contact-info-label">Narahubung</span>
                  <strong className="contact-info-value">
                    {contact.person} ({contact.role})
                  </strong>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="contact-info-label">WhatsApp</span>
                  <strong className="contact-info-value">{contact.whatsappDisplay}</strong>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-info-label">Alamat</span>
                  <p className="contact-info-address">{address.full}</p>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={contact.whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary contact-wa-btn"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chat WhatsApp ({contact.person})</span>
              </a>

              <button
                type="button"
                className="btn btn--secondary contact-copy-btn"
                onClick={handleCopyPhone}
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
