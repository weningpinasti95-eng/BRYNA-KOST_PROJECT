import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Gallery.css'

const CATEGORIES = ['Semua', 'Hunian', 'Kamar', 'Fasilitas']

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [activeIndex, setActiveIndex] = useState(null)

  const filteredItems =
    selectedCategory === 'Semua'
      ? kosData.gallery
      : kosData.gallery.filter((item) => item.category === selectedCategory)

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null

  useEffect(() => {
    if (activeIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length)
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, filteredItems.length])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setActiveIndex(null)
  }

  return (
    <section id="galeri" className="section section--white gallery-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Images size={14} aria-hidden="true" />
            Galeri Hunian
          </span>
          <h2 className="section-title">Lihat Suasana Bryna Kos</h2>
          <p className="section-subtitle">
            Jelajahi tampilan bangunan, kamar tipe reguler, dan fasilitas bersama yang
            tersedia di lingkungan kami.
          </p>
        </div>

        <div className="gallery-filters" role="tablist" aria-label="Filter kategori galeri">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`gallery-filter-btn ${
                selectedCategory === category ? 'gallery-filter-btn--active' : ''
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setActiveIndex(index)}
              aria-label={`Perbesar gambar ${item.title}`}
            >
              <div className="gallery-card-media">
                <img
                  src={item.src}
                  alt={item.title}
                  className="gallery-card-image"
                  loading="lazy"
                />
                <span className="gallery-card-zoom" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </div>
              <div className="gallery-card-body">
                <span className="gallery-card-category">{item.category}</span>
                <h3 className="gallery-card-title">{item.title}</h3>
                <p className="gallery-card-caption">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              aria-label="Tutup pratinjau gambar"
              onClick={() => setActiveIndex(null)}
            >
              <X size={20} />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="gallery-lightbox-image"
            />

            <div className="gallery-lightbox-footer">
              <div>
                <span className="gallery-card-category">{activeItem.category}</span>
                <h3 className="gallery-lightbox-title">{activeItem.title}</h3>
                <p className="gallery-lightbox-caption">{activeItem.caption}</p>
              </div>

              {filteredItems.length > 1 && (
                <div className="gallery-lightbox-nav">
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    aria-label="Gambar sebelumnya"
                    onClick={() =>
                      setActiveIndex(
                        (prev) =>
                          (prev - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    aria-label="Gambar berikutnya"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % filteredItems.length)
                    }
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
