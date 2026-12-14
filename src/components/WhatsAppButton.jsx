import { MessageCircle } from 'lucide-react'
import { kosData } from '../data/kosData'
import './WhatsAppButton.css'

function WhatsAppButton() {
  const { contact } = kosData

  return (
    <a
      href={contact.whatsappInquiryUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float-btn"
      aria-label={`Hubungi ${contact.person} via WhatsApp`}
      title={`Hubungi ${contact.person} via WhatsApp`}
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="wa-float-label">Hubungi via WhatsApp</span>
    </a>
  )
}

export default WhatsAppButton
