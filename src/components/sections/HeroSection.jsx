import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  ClipboardCheck,
  Users,
  MessageSquareHeart,
  BookOpen,
} from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';
import heroPhoto1 from '../../assets/photos/photo-1.webp';
import heroPhoto2 from '../../assets/photos/photo-2.webp';
import heroPhoto3 from '../../assets/photos/photo-3.webp';
import heroPhoto4 from '../../assets/photos/photo-4.webp';

const heroSlides = [heroPhoto1, heroPhoto2, heroPhoto3, heroPhoto4];

const featurePillars = [
  {
    num: '01',
    icon: Compass,
    title: 'Concept-First Teaching',
    description:
      'Every topic is built from fundamental principles so students understand the "why" behind every concept.',
  },
  {
    num: '02',
    icon: ClipboardCheck,
    title: 'Regular Tests & Feedback',
    description:
      'Periodic chapter tests and board-pattern evaluations help identify weak areas early and build confidence.',
  },
  {
    num: '03',
    icon: Users,
    title: 'Focused Batch Attention',
    description:
      'Disciplined classroom environment where every student is encouraged to ask questions and clear doubts directly.',
  },
  {
    num: '04',
    icon: MessageSquareHeart,
    title: 'Parent Progress Updates',
    description:
      'Transparent communication with parents regarding attendance, test performance, and classroom discipline.',
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);

  return (
    <section id="top" className="relative bg-white pb-12 sm:pb-16">
      {/* Full-Width Hero Banner */}
      <div className="relative overflow-hidden bg-[#0F2239] text-white pt-16 pb-32 sm:pt-24 sm:pb-40">
        {/* 4-Photo Background Slideshow */}
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={activeSlide}
              src={heroSlides[activeSlide]}
              alt=""
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 0.72, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[#0F2239]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2239]/90 via-[#0F2239]/65 to-transparent" />
        </div>

        {/* Left / Right Circular Slider Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-[#FDA31B] text-white hover:text-[#0F2239] backdrop-blur-sm border border-white/25 items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-[#FDA31B] text-white hover:text-[#0F2239] backdrop-blur-sm border border-white/25 items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Left-Aligned Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl space-y-6"
          >
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#FDA31B]">
              <BookOpen className="w-4 h-4" />
              <span className="border-b-2 border-[#FDA31B] pb-0.5">
                Welcome to {instituteConfig.identity.name}!
              </span>
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.12] text-white">
              Building{' '}
              <span className="text-[#FDA31B]">Strong Academic</span>{' '}
              Foundations in Khagaul
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Guided by Director{' '}
              <strong className="text-white font-semibold">
                {instituteConfig.identity.director.name}
              </strong>{' '}
              at Moti Chowk, Khagaul, Patna — offering structured conceptual
              clarity, regular assessments, and personal mentorship for school
              and board students.
            </p>

            {/* Two Side-by-Side CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#admission"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[24px_24px_24px_0] text-sm sm:text-base font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] shadow-lg shadow-[#FDA31B]/25 transition-all"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[24px_24px_24px_0] text-sm sm:text-base font-bold bg-white text-[#0F2239] hover:bg-slate-100 shadow-lg transition-all"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4 text-[#116E63]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Overlapping 4 Floating Feature Cards */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featurePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
                className="group relative rounded-[28px_28px_28px_0] bg-white p-6 shadow-xl shadow-slate-900/8 border border-slate-100 hover:-translate-y-1 transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-13 h-13 rounded-full bg-[#116E63] text-white flex items-center justify-center shadow-md shadow-[#116E63]/20 group-hover:bg-[#FDA31B] group-hover:text-[#0F2239] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl font-bold text-transparent select-none leading-none"
                    style={{ WebkitTextStroke: '1.5px #CBD5E1' }}
                  >
                    {pillar.num}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#0F2239]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
