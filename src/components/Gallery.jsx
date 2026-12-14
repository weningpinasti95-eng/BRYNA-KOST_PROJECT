import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react'
import './Gallery.css'

const CATEGORIES = ['Semua', 'Hunian', 'Kamar', 'Fasilitas']

const GALLERY_ITEMS = [
  {
    id: 'tampak-depan',
    title: 'Tampak Depan Bryna Kos',
    category: 'Hunian',
    src: '/images/hero/WhatsApp%20Image%202026-12-14%20at%2020.21.54.jpeg',
    caption: 'Fasad depan bangunan Bryna Kos dua lantai dengan pagar pengaman dan area parkir.',
  },
  {
    id: 'lorong-utama',
    title: 'Lorong Utama Kamar Kos',
    category: 'Hunian',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.51.jpeg',
    caption: 'Koridor hunian yang bersih, terang, dan rapi dengan deretan kamar bernomor.',
  },
  {
    id: 'pintu-kamar-07',
    title: 'Pintu Kamar 07',
    category: 'Kamar',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.47%20(1).jpeg',
    caption: 'Pintu kayu bernomor kamar lengkap dengan jendela kaca dan meteran listrik mandiri.',
  },
  {
    id: 'area-kamar-05',
    title: 'Area Pintu Kamar 05',
    category: 'Hunian',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.51%20(1).jpeg',
    caption: 'Akses koridor menuju kamar 05 dengan pencahayaan alami dan meteran listrik per kamar.',
  },
  {
    id: 'interior-kasur',
    title: 'Interior Kamar & Kasur',
    category: 'Kamar',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.47.jpeg',
    caption: 'Suasana dalam kamar dengan kasur nyaman dan lantai keramik bersih.',
  },
  {
    id: 'meja-belajar-lemari',
    title: 'Meja Belajar & Lemari Pakaian',
    category: 'Kamar',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.52.jpeg',
    caption: 'Set meja belajar, kursi, rak dinding, dan lemari pakaian minimalis di dalam kamar.',
  },
  {
    id: 'unit-ac-kamar',
    title: 'Unit AC Kamar',
    category: 'Kamar',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.50%20(2).jpeg',
    caption: 'Pendingin udara (AC) di setiap kamar untuk kenyamanan istirahat dan belajar.',
  },
  {
    id: 'kamar-mandi-pribadi',
    title: 'Kamar Mandi Pribadi',
    category: 'Kamar',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.50%20(1).jpeg',
    caption: 'Kamar mandi dalam yang bersih dengan ventilasi udara dan cahaya alami.',
  },
  {
    id: 'balkon-atas',
    title: 'Balkon Lantai Atas',
    category: 'Hunian',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.48.jpeg',
    caption: 'Area balkon lantai atas dengan pemandangan lingkungan sekitar yang asri.',
  },
  {
    id: 'teras-balkon',
    title: 'Teras Balkon & Lingkungan Sekitar',
    category: 'Hunian',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.48%20(1).jpeg',
    caption: 'Teras balkon luas dan terbuka dengan sirkulasi udara yang segar.',
  },
  {
    id: 'dapur-bersama',
    title: 'Area Dapur Bersama',
    category: 'Fasilitas',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.49.jpeg',
    caption: 'Dapur bersama dilengkapi kabinet penyimpanan, wastafel, kompor, dan kulkas.',
  },
  {
    id: 'area-wifi-bersama',
    title: 'Area Wi-Fi & Ruang Bersama',
    category: 'Fasilitas',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.49%20(2).jpeg',
    caption: 'Area bersama yang dilengkapi router Wi-Fi, televisi, dan kabinet penyimpanan.',
  },
  {
    id: 'rak-sepatu',
    title: 'Rak Sepatu Penghuni',
    category: 'Fasilitas',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.48%20(2).jpeg',
    caption: 'Rak sepatu tertata rapi untuk menjaga kebersihan dan kerapian area lorong.',
  },
  {
    id: 'akses-tangga',
    title: 'Akses Tangga & Pintu Besi',
    category: 'Hunian',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.50.jpeg',
    caption: 'Tangga menuju lantai atas yang dilengkapi pintu pengaman.',
  },
  {
    id: 'toren-air',
    title: 'Area Toren Air Atas',
    category: 'Fasilitas',
    src: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.49%20(1).jpeg',
    caption: 'Tangki penampungan air bersih berkapasitas besar untuk suplai air harian.',
  },
]

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [activeIndex, setActiveIndex] = useState(null)
  const closeButtonRef = useRef(null)
  const lastTriggerRef = useRef(null)

  const filteredItems =
    selectedCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory)

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus()
      lastTriggerRef.current = null
    }
  }, [])

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    )
  }, [filteredItems.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    )
  }, [filteredItems.length])

  useEffect(() => {
    if (activeIndex === null) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevious()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [activeIndex, closeLightbox, showNext, showPrevious])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setActiveIndex(null)
  }

  const handleOpenLightbox = (index, event) => {
    lastTriggerRef.current = event.currentTarget
    setActiveIndex(index)
  }

  return (
    <section
      id="galeri"
      className="section section--white gallery-section"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Images size={14} aria-hidden="true" />
            Galeri Hunian
          </span>
          <h2 id="gallery-heading" className="section-title">
            Lihat Suasana Bryna Kos
          </h2>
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
              onClick={(event) => handleOpenLightbox(index, event)}
              aria-label={`Perbesar gambar ${item.title}`}
            >
              <div className="gallery-card-media">
                <img
                  src={item.src}
                  alt={`${item.title} — ${item.caption}`}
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
          aria-labelledby="gallery-lightbox-title"
          aria-describedby="gallery-lightbox-caption"
          onClick={closeLightbox}
        >
          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gallery-lightbox-header">
              <span className="gallery-lightbox-counter" aria-live="polite">
                {activeIndex + 1} / {filteredItems.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="gallery-lightbox-close"
                aria-label="Tutup pratinjau gambar"
                onClick={closeLightbox}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <img
                src={activeItem.src}
                alt={`${activeItem.title} — ${activeItem.caption}`}
                className="gallery-lightbox-image"
              />
            </div>

            <div className="gallery-lightbox-footer">
              <div className="gallery-lightbox-meta">
                <span className="gallery-card-category">{activeItem.category}</span>
                <h3 id="gallery-lightbox-title" className="gallery-lightbox-title">
                  {activeItem.title}
                </h3>
                <p id="gallery-lightbox-caption" className="gallery-lightbox-caption">
                  {activeItem.caption}
                </p>
              </div>

              {filteredItems.length > 1 && (
                <div className="gallery-lightbox-nav">
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    aria-label="Gambar sebelumnya"
                    onClick={showPrevious}
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    aria-label="Gambar berikutnya"
                    onClick={showNext}
                  >
                    <ChevronRight size={20} aria-hidden="true" />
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
