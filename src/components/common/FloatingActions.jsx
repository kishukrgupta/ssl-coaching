import { MessageCircle, Phone } from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

export function FloatingActions() {
  const { whatsapp, contact } = instituteConfig;

  const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <>
      {/* Floating WhatsApp Button (Tooltip on hover only) */}
      {whatsapp.enabled && (
        <div className="fixed bottom-20 md:bottom-5 right-5 z-40 group flex items-center gap-2">
          <span className="hidden md:inline-block opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity px-3 py-1 rounded-full bg-[#0F2239] text-white text-xs font-semibold shadow-lg">
            Chat on WhatsApp
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#116E63] text-white shadow-xl shadow-black/25 hover:bg-[#0d5950] hover:scale-105 transition-all border border-white/20"
          >
            <MessageCircle className="w-5 h-5 text-[#FDA31B]" />
            <span className="hidden sm:inline text-sm font-bold">
              WhatsApp
            </span>
          </a>
        </div>
      )}

      {/* Mobile Sticky Bottom Call & Enquire Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F2239]/98 backdrop-blur-md border-t border-white/15 px-3 py-2 grid grid-cols-2 gap-2.5">
        <a
          href={contact.telHref}
          className="flex items-center justify-center gap-2 py-2.5 rounded-[16px_16px_16px_0] bg-[#116E63] text-white text-sm font-semibold"
        >
          <Phone className="w-4 h-4 text-[#FDA31B]" />
          <span>Call Now</span>
        </a>
        <a
          href="#admission"
          className="flex items-center justify-center py-2.5 rounded-[16px_16px_16px_0] bg-[#FDA31B] text-[#0F2239] text-sm font-bold"
        >
          Admission Enquiry
        </a>
      </div>
    </>
  );
}
