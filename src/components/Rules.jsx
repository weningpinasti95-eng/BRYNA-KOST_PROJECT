import { Clock, Package, ScrollText, ShieldCheck, Users } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Rules.css'

const RULE_ITEMS = [
  {
    number: 1,
    title: 'Akses Area Lantai Atas',
    icon: ShieldCheck,
    text: 'Tamu laki-laki tidak diperbolehkan masuk ke area lantai atas tanpa izin.',
  },
  {
    number: 2,
    title: 'Pengantaran Makanan & Paket',
    icon: Package,
    text: 'Pesanan GrabFood, GoFood, dan layanan pengantaran makanan atau paket lainnya harus berhenti di gerbang depan.',
  },
  {
    number: 3,
    title: 'Batas Jam Malam',
    icon: Clock,
    text: 'Penghuni wajib mengikuti batas jam malam pukul 00.00 WIB.',
  },
  {
    number: 4,
    title: 'Ketentuan Biaya Tamu',
    icon: Users,
    text: 'Tidak ada biaya tambahan untuk tamu.',
  },
]

function Rules() {
  const rules = RULE_ITEMS.map((item, index) => ({
    ...item,
    text: kosData.rules?.[index]?.text || item.text,
  }))

  return (
    <section
      id="peraturan"
      className="section section--cream rules-section"
      aria-labelledby="rules-heading"
    >
      <div id="tata-tertib" className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <ScrollText size={14} aria-hidden="true" />
            Tata Tertib Kos
          </span>
          <h2 id="rules-heading" className="section-title">
            Peraturan &amp; Kenyamanan Bersama
          </h2>
          <p className="section-subtitle">
            Seluruh penghuni dan tamu diharapkan mematuhi aturan berikut demi menjaga
            keamanan, ketertiban, serta kenyamanan lingkungan hunian.
          </p>
        </div>

        <ol className="rules-grid">
          {rules.map((rule) => {
            const IconComponent = rule.icon
            return (
              <li key={rule.number} className="rule-card">
                <div className="rule-card-top">
                  <span className="rule-number">
                    Aturan {String(rule.number).padStart(2, '0')}
                  </span>
                  <span className="rule-icon" aria-hidden="true">
                    <IconComponent size={20} strokeWidth={1.9} />
                  </span>
                </div>
                <div className="rule-card-body">
                  <h3 className="rule-title">{rule.title}</h3>
                  <p className="rule-text">{rule.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Rules
