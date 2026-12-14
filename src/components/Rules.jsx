import { Clock, PackageCheck, ScrollText, ShieldAlert, UserCheck } from 'lucide-react'
import { kosData } from '../data/kosData'
import './Rules.css'

const RULE_ICONS = [ShieldAlert, PackageCheck, Clock, UserCheck]

function Rules() {
  return (
    <section id="tata-tertib" className="section section--cream rules-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <ScrollText size={14} aria-hidden="true" />
            Tata Tertib Kos
          </span>
          <h2 className="section-title">Ketentuan &amp; Kenyamanan Bersama</h2>
          <p className="section-subtitle">
            Seluruh penghuni dan tamu diharapkan mematuhi aturan berikut demi menjaga
            keamanan, ketertiban, serta kenyamanan lingkungan hunian.
          </p>
        </div>

        <ol className="rules-grid">
          {kosData.rules.map((rule, index) => {
            const IconComponent = RULE_ICONS[index] || ScrollText
            return (
              <li key={rule.number} className="rule-card">
                <div className="rule-card-top">
                  <span className="rule-number">
                    {String(rule.number).padStart(2, '0')}
                  </span>
                  <span className="rule-icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </span>
                </div>
                <p className="rule-text">{rule.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Rules
