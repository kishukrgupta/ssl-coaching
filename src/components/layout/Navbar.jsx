import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, GraduationCap, ArrowUpRight } from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Director & Faculty', href: '#faculty' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Non-sticky top demo preview notice bar (scrolls away naturally) */}
      {instituteConfig.isProvisionalDemo && (
        <div className="bg-[#060E1C] text-slate-200 text-xs py-1.5 px-4 border-b border-[#D4AF37]/25">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <strong className="text-[#F3D06B] font-semibold">Demo Preview:</strong>
              <span>{instituteConfig.provisionalBadgeText}</span>
            </span>
            <span className="hidden sm:inline text-slate-400">
              {instituteConfig.contact.address.line2}, {instituteConfig.contact.address.city}
            </span>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 w-full">
      {/* Main Navigation */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A1628]/95 backdrop-blur-md shadow-lg shadow-[#0A1628]/15 border-b border-[#D4AF37]/20'
            : 'bg-[#0A1628]/90 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F3D06B] via-[#D4AF37] to-[#B8911F] p-[1.5px] shadow-md shadow-[#D4AF37]/20">
              <div className="w-full h-full rounded-[10px] bg-[#0A1628] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-[#F3D06B] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-none">
                {instituteConfig.identity.name}
              </span>
              <span className="text-[11px] text-[#F3D06B]/90 font-medium tracking-wider uppercase mt-0.5">
                Khagaul • Patna
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-200 hover:text-[#F3D06B] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={instituteConfig.contact.telHref}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-100 border border-white/15 hover:border-[#D4AF37]/60 hover:text-[#F3D06B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{instituteConfig.contact.primaryPhone}</span>
            </a>
            <a
              href="#admission"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0A1628] hover:brightness-105 shadow-md shadow-[#D4AF37]/20 transition-all"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-[#F3D06B] hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden bg-[#0A1628] border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-[#F3D06B] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
                  <a
                    href={instituteConfig.contact.telHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium text-white border border-white/20"
                  >
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="#admission"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-sm font-semibold bg-[#D4AF37] text-[#0A1628]"
                  >
                    <span>Admission</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
    </>
  );
}
