import { MessageCircle } from 'lucide-react'
import { kosData } from '../data/kosData'
import './WhatsAppButton.css'

function WhatsAppButton() {
  return (
    <a
      href={kosData.contact.whatsappInquiryUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float-btn"
      aria-label={`Hubungi ${kosData.contact.person} melalui WhatsApp`}
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="wa-float-label">Tanya via WhatsApp</span>
    </a>
  )
}

export default WhatsAppButton
