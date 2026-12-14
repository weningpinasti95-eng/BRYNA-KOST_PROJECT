import {
  AirVent,
  Archive,
  Bath,
  BedDouble,
  BookOpen,
  Car,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react'
import './Facilities.css'

const ROOM_FACILITIES = [
  {
    id: 'ac',
    name: 'AC',
    description: 'Pendingin udara di setiap kamar.',
    icon: AirVent,
  },
  {
    id: 'kamar-mandi-pribadi',
    name: 'Kamar mandi pribadi',
    description: 'Kamar mandi tersedia di dalam kamar.',
    icon: Bath,
  },
  {
    id: 'kasur',
    name: 'Kasur',
    description: 'Kasur untuk menunjang waktu istirahat.',
    icon: BedDouble,
  },
  {
    id: 'lemari-pakaian',
    name: 'Lemari pakaian',
    description: 'Ruang penyimpanan pakaian pribadi.',
    icon: Archive,
  },
  {
    id: 'meja-belajar',
    name: 'Meja belajar',
    description: 'Area untuk belajar dan mengerjakan tugas.',
    icon: BookOpen,
  },
  {
    id: 'listrik-kamar',
    name: 'Listrik masing-masing kamar',
    description: 'Penggunaan listrik dihitung per kamar.',
    icon: Zap,
  },
]

const GENERAL_FACILITIES = [
  {
    id: 'wifi',
    name: 'Wi-Fi',
    description: 'Akses internet untuk kebutuhan sehari-hari.',
    icon: Wifi,
  },
  {
    id: 'area-parkir',
    name: 'Area parkir',
    description: 'Area parkir untuk penghuni.',
    icon: Car,
  },
]

function FacilityCard({ facility, category }) {
  const IconComponent = facility.icon

  return (
    <article className="facility-card">
      <div className="facility-card-top">
        <div className="facility-card-icon" aria-hidden="true">
          <IconComponent size={22} strokeWidth={1.9} />
        </div>
        <span className="facility-card-badge">{category}</span>
      </div>
      <div className="facility-card-body">
        <h4 className="facility-card-title">{facility.name}</h4>
        <p className="facility-card-desc">{facility.description}</p>
      </div>
    </article>
  )
}

function Facilities() {
  return (
    <section
      id="fasilitas"
      className="section section--beige facilities-section"
      aria-labelledby="facilities-heading"
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Fasilitas Hunian
          </span>
          <h2 id="facilities-heading" className="section-title">
            Fasilitas Lengkap &amp; Nyaman
          </h2>
          <p className="section-subtitle">
            Delapan fasilitas utama yang dirancang untuk mendukung kenyamanan
            istirahat, aktivitas belajar, dan kebutuhan harian penghuni Bryna Kos.
          </p>
        </div>

        <div className="facilities-groups">
          <div className="facilities-group" aria-labelledby="room-facilities-heading">
            <div className="facilities-group-header">
              <h3 id="room-facilities-heading" className="facilities-group-title">
                Fasilitas Kamar
              </h3>
              <span className="facilities-group-count">6 Fasilitas</span>
            </div>
            <div className="facilities-grid facilities-grid--room">
              {ROOM_FACILITIES.map((facility) => (
                <FacilityCard
                  key={facility.id}
                  facility={facility}
                  category="Kamar"
                />
              ))}
            </div>
          </div>

          <div className="facilities-group" aria-labelledby="general-facilities-heading">
            <div className="facilities-group-header">
              <h3 id="general-facilities-heading" className="facilities-group-title">
                Fasilitas Umum
              </h3>
              <span className="facilities-group-count">2 Fasilitas</span>
            </div>
            <div className="facilities-grid facilities-grid--general">
              {GENERAL_FACILITIES.map((facility) => (
                <FacilityCard
                  key={facility.id}
                  facility={facility}
                  category="Umum"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Facilities
