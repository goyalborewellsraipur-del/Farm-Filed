'use client'
import { MessageCircle } from 'lucide-react'
export default function WhatsAppButton({ phone }: { phone: string }) {
  const num = phone.replace(/\D/g, '')
  return (
    <a href={`https://wa.me/91${num}`} target="_blank" rel="noopener noreferrer"
      className="whatsapp-btn" title="Chat on WhatsApp" aria-label="WhatsApp">
      <MessageCircle size={28} fill="white" strokeWidth={0} />
    </a>
  )
}
