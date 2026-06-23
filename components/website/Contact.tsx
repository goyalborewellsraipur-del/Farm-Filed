'use client'
import { SiteSettings } from '@/lib/supabase'
import { Phone, Mail, MapPin, Globe, Clock, MessageCircle } from 'lucide-react'

export default function Contact({ settings }: { settings: SiteSettings | null }) {
  const phone = settings?.phone || '8982970994'
  const email = settings?.email || 'info@farmfield.in'
  const address = settings?.address || 'Beside Summet City of Dreams, Kachna, Raipur, C.G.'
  const whatsapp = settings?.whatsapp || phone
  const mapUrl = settings?.map_embed_url ||
    'https://maps.google.com/maps?q=Kachna+Raipur+Chhattisgarh&output=embed'

  const info = [
    { icon: <Phone size={20} />, label: 'Phone / WhatsApp', value: phone, href: `tel:${phone}`, color: 'bg-green-600' },
    { icon: <Mail size={20} />, label: 'Email', value: email, href: `mailto:${email}`, color: 'bg-amber-500' },
    { icon: <MapPin size={20} />, label: 'Address', value: address, href: '#', color: 'bg-blue-600' },
    { icon: <Globe size={20} />, label: 'Website', value: settings?.website || 'farmfield.in', href: '#', color: 'bg-purple-600' },
    { icon: <Clock size={20} />, label: 'Working Hours', value: 'Monday – Saturday: 9AM to 7PM', href: '#', color: 'bg-rose-500' },
  ]

  return (
    <section id="contact" className="py-24 bg-[#fafaf7]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <span className="section-label mb-5">Contact Us</span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-3">Get In Touch</h2>
          <div className="w-12 h-1 bg-amber-400 rounded mx-auto mb-4"></div>
          <p className="text-gray-500">Best Price Available — Contact us for bulk orders & dealer enquiries</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
            <div className="space-y-3">
              {info.map((item, i) => (
                <a key={i} href={item.href}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all group">
                  <div className={`${item.color} text-white p-2.5 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 mb-0.5">{item.label}</p>
                    <p className="font-semibold text-gray-800 text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-3 mt-7">
              <a href={`tel:${phone}`}
                className="flex-1 bg-[#15803d] hover:bg-[#14532d] text-white py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all">
                <Phone size={17} /> Call Now
              </a>
              <a href={`https://wa.me/91${whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer"
                className="flex-1 bg-[#25d366] hover:bg-[#1ebe5d] text-white py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all">
                <MessageCircle size={17} /> WhatsApp
              </a>
            </div>
          </div>

          {/* Map — url comes from admin panel */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full min-h-[380px]">
            <iframe
              src={mapUrl}
              width="100%" height="100%"
              style={{ border: 0, minHeight: '380px', display: 'block' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Farm Field Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
