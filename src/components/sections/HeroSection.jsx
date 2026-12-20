import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  ArrowRight,
  MapPin,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';
import heroPhoto1 from '../../assets/photos/photo-1.webp';
import heroPhoto2 from '../../assets/photos/photo-2.webp';
import heroPhoto3 from '../../assets/photos/photo-3.webp';
import heroPhoto4 from '../../assets/photos/photo-4.webp';

const heroSlides = [heroPhoto1, heroPhoto2, heroPhoto3, heroPhoto4];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A1628] text-white pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* 4-Photo Background Slideshow with Smooth Transition */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeSlide}
            src={heroSlides[activeSlide]}
            alt=""
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.65, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.3, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
        {/* Navy & Gold Contrast Overlay (lighter so photos remain clearly visible) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060E1C]/85 via-[#0A1628]/55 to-[#0F213E]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-[#0A1628]/30" />
      </div>

      {/* Decorative Gold & Navy Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/40 text-xs sm:text-sm font-medium text-[#F3D06B]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{instituteConfig.identity.establishedLabel}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.12] text-white">
              Building Strong Academic Foundations at{' '}
              <span className="bg-gradient-to-r from-[#F3D06B] via-[#D4AF37] to-[#F3D06B] bg-clip-text text-transparent">
                {instituteConfig.identity.name}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Guided by Director{' '}
              <strong className="text-white font-semibold">
                {instituteConfig.identity.director.name}
              </strong>{' '}
              at Moti Chowk, Khagaul, Patna — offering structured conceptual
              clarity, regular assessments, and personal mentorship for school
              and board students.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#admission"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0A1628] shadow-lg shadow-[#D4AF37]/25 hover:brightness-105 transition-all"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-[#D4AF37]/50 transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#F3D06B]" />
                <span>Explore Courses</span>
              </a>

              <a
                href={instituteConfig.contact.telHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-medium text-[#F3D06B] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{instituteConfig.contact.primaryPhone}</span>
              </a>
            </div>

            {/* Address Strip & Slide Indicators */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{instituteConfig.contact.address.full}</span>
              </div>

              <div
                className="flex items-center gap-2 shrink-0"
                aria-label="Hero background slide indicators"
              >
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show hero photo ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx
                        ? 'w-7 bg-[#D4AF37]'
                        : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
