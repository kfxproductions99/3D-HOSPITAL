import { MessageCircle } from 'lucide-react'
import { HOSPITAL_INFO } from '@/data/facilities'

export function WhatsAppButton() {
  const href = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(HOSPITAL_INFO.whatsappMessage)}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hospital on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.85)] transition-transform duration-300 hover:scale-110 focus-visible:outline-white sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/55"
        style={{ animation: 'pulse-ring 2.6s ease-out infinite' }}
      />
      <MessageCircle size={27} className="relative" aria-hidden />
    </a>
  )
}
