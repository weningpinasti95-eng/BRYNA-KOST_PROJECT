import { useEffect, useState } from 'react'
import { Home, Menu, MessageCircle, X } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#beranda" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-brand-icon" aria-hidden="true">
            <Home size={18} />
          </span>
          <span className="navbar-brand-text">
            <strong>{kosData.business.name}</strong>
            <small>Purwokerto</small>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Navigasi utama">
          {kosData.navigation.map((item) => (
            <a key={item.href} href={item.href} className="navbar-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            href={kosData.contact.whatsappInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary navbar-wa-btn"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Tanya Kos</span>
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="navbar-mobile-drawer"
          aria-label="Navigasi seluler"
        >
          <div className="container navbar-mobile-inner">
            {kosData.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar-mobile-link"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href={kosData.contact.whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary navbar-mobile-cta"
              onClick={closeMenu}
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Hubungi {kosData.contact.person} (WhatsApp)</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
