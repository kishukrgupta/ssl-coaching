import { MessageCircle, Phone } from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

export function FloatingActions() {
  const { whatsapp, contact } = instituteConfig;

  const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <>
      {/* Floating WhatsApp Button (Configurable until number is verified) */}
      {whatsapp.enabled && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-1.5">
          {!whatsapp.isVerified && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#0A1628] text-[#F3D06B] border border-[#D4AF37]/40 text-[10px] font-semibold shadow-md">
              {whatsapp.unverifiedLabel}
            </span>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              whatsapp.isVerified
                ? whatsapp.verifiedLabel
                : whatsapp.unverifiedLabel
            }
            className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-950/30 hover:bg-emerald-500 hover:scale-105 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline text-sm font-semibold">
              {whatsapp.isVerified ? 'WhatsApp Us' : 'WhatsApp (Demo)'}
            </span>
          </a>
        </div>
      )}

      {/* Mobile Sticky Bottom Call & Enquire Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A1628]/95 backdrop-blur-md border-t border-[#D4AF37]/30 px-3 py-2 grid grid-cols-2 gap-2.5">
        <a
          href={contact.telHref}
          className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold border border-white/15"
        >
          <Phone className="w-4 h-4 text-[#F3D06B]" />
          <span>Call Now</span>
        </a>
        <a
          href="#admission"
          className="flex items-center justify-center py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0A1628] text-sm font-bold"
        >
          Admission Enquiry
        </a>
      </div>
    </>
  );
}
