import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  GraduationCap,
  ArrowRight,
  MapPin,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Toppers', href: '#achievements' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { contact, social, whatsapp, identity } = instituteConfig;

  const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <>
      {/* Non-sticky Two-Tone Top Utility Bar (Scrolls away naturally) */}
      <div className="w-full text-white text-xs overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left ~30% Golden Amber */}
          <div className="md:col-span-4 bg-[#FDA31B] text-[#0F2239] px-4 sm:px-6 py-2 flex items-center justify-between md:justify-end gap-4 font-semibold">
            <span className="tracking-wide">Follow Us:</span>
            <div className="flex items-center gap-2.5">
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-6 h-6 rounded-full bg-[#0F2239]/10 hover:bg-[#0F2239] hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-6 h-6 rounded-full bg-[#0F2239]/10 hover:bg-[#0F2239] hover:text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right ~70% Deep Emerald Teal */}
          <div className="md:col-span-8 bg-[#116E63] text-white px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between md:justify-start gap-x-6 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FDA31B] shrink-0" />
              <span>
                {contact.address.line2}, {contact.address.city}
              </span>
            </span>
            <a
              href={social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#FDA31B] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#FDA31B] shrink-0" />
              <span>{social.instagram.handle}</span>
            </a>
            <a
              href={contact.telHref}
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[#FDA31B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FDA31B] shrink-0" />
              <span>{contact.primaryPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Crisp White Main Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white/98 backdrop-blur-md shadow-md shadow-slate-900/5 border-b border-slate-100">
        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4"
        >
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-[16px_16px_16px_0] bg-[#116E63] flex items-center justify-center shadow-md shadow-[#116E63]/20 group-hover:bg-[#0F2239] transition-colors">
              <GraduationCap className="w-6 h-6 text-[#FDA31B]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold text-[#0F2239] tracking-tight leading-none">
                {identity.name}
              </span>
              <span className="text-[11px] text-[#116E63] font-semibold tracking-wider uppercase mt-0.5">
                Khagaul • Patna
              </span>
            </div>
          </a>

          {/* Center Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[#0F2239] hover:text-[#116E63] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#FDA31B] hover:after:w-full after:transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="#admission"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[24px_24px_24px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] shadow-md shadow-[#FDA31B]/25 transition-all"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-[#0F2239] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1.5">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F2239] hover:bg-slate-50 hover:text-[#116E63] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <a
                    href={contact.telHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-[18px_18px_18px_0] text-sm font-semibold text-white bg-[#116E63]"
                  >
                    <Phone className="w-4 h-4 text-[#FDA31B]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="#admission"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[18px_18px_18px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
