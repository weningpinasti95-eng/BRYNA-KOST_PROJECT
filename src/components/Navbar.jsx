import { useEffect, useRef, useState } from 'react'
import { Home, Menu, Phone, X } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Navbar.css'

const NAV_LABEL_OVERRIDES = {
  '#tata-tertib': 'Peraturan',
}

const NAV_ITEMS = kosData.navigation
  .filter((item) => item.href !== '#kontak')
  .map((item) => ({
    ...item,
    label: NAV_LABEL_OVERRIDES[item.href] || item.label,
  }))

const CONTACT_ITEM = kosData.navigation.find((item) => item.href === '#kontak') || {
  label: 'Kontak',
  href: '#kontak',
}

const OBSERVED_SECTIONS = [...NAV_ITEMS.map((item) => item.href), CONTACT_ITEM.href]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#beranda')
  const headerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionElements = OBSERVED_SECTIONS.map((href) =>
      document.getElementById(href.slice(1)),
    ).filter(Boolean)

    if (sectionElements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries.length > 0) {
          setActiveHref(`#${visibleEntries[0].target.id}`)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    sectionElements.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const handleNavClick = (event, href) => {
    setActiveHref(href)
    closeMenu()

    if (!href.startsWith('#')) return

    const target = document.getElementById(href.slice(1))
    if (!target) return

    event.preventDefault()

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const navHeight = headerRef.current ? headerRef.current.offsetHeight : 76
    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - navHeight + 1,
    )

    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })

    if (window.location.hash !== href) {
      window.history.replaceState(null, '', href)
    }
  }

  return (
    <header
      ref={headerRef}
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
    >
      <a
        href="#beranda"
        className="navbar-skip-link"
        onClick={(event) => handleNavClick(event, '#beranda')}
      >
        Langsung ke konten utama
      </a>

      <div className="container navbar-inner">
        <a
          href="#beranda"
          className="navbar-brand"
          aria-label={`${kosData.business.name} - Kembali ke beranda`}
          onClick={(event) => handleNavClick(event, '#beranda')}
        >
          <span className="navbar-brand-icon" aria-hidden="true">
            <Home size={18} />
          </span>
          <span className="navbar-brand-text">
            <strong>{kosData.business.name}</strong>
            <small>Purwokerto</small>
          </span>
        </a>

        <nav className="navbar-nav" aria-label="Navigasi utama">
          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href
              return (
                <li key={item.href} className="navbar-link-item">
                  <a
                    href={item.href}
                    className={`navbar-link ${isActive ? 'navbar-link--active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => handleNavClick(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a
            href={CONTACT_ITEM.href}
            className={`btn btn--primary navbar-contact-btn ${
              activeHref === CONTACT_ITEM.href ? 'navbar-contact-btn--active' : ''
            }`}
            aria-current={activeHref === CONTACT_ITEM.href ? 'location' : undefined}
            onClick={(event) => handleNavClick(event, CONTACT_ITEM.href)}
          >
            <Phone size={15} aria-hidden="true" />
            <span>{CONTACT_ITEM.label}</span>
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="navbar-mobile-drawer"
          aria-label="Navigasi seluler"
        >
          <div className="container">
            <ul className="navbar-mobile-inner">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`navbar-mobile-link ${
                        isActive ? 'navbar-mobile-link--active' : ''
                      }`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => handleNavClick(event, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>

            <a
              href={CONTACT_ITEM.href}
              className="btn btn--primary navbar-mobile-cta"
              onClick={(event) => handleNavClick(event, CONTACT_ITEM.href)}
            >
              <Phone size={17} aria-hidden="true" />
              <span>Hubungi Kami</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
