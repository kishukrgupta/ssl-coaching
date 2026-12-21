import { motion } from 'framer-motion';
import {
  Phone,
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Quote,
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { instituteConfig } from '../../config/instituteConfig';
import photo2 from '../../assets/photos/photo-2.webp';
import photo3 from '../../assets/photos/photo-3.webp';
import photo5 from '../../assets/photos/photo-5.webp';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          {/* Left Column: Asymmetrical Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 gap-4 sm:gap-5 items-center"
          >
            {/* Left Half: Tall photo + Amber highlight badge card */}
            <div className="space-y-4 sm:space-y-5">
              <div className="aspect-[3/4] rounded-[40px_40px_40px_0] overflow-hidden shadow-lg border border-slate-100">
                <img
                  src={photo2}
                  alt="Students at S.S.L Coaching Khagaul"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-[28px_28px_28px_0] bg-[#FDA31B] text-[#0F2239] p-4 sm:p-5 shadow-lg flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white text-[#116E63] flex items-center justify-center shrink-0 shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold leading-tight">
                    Classes 6 – 12
                  </p>
                  <p className="text-xs font-semibold text-[#0F2239]/85 mt-0.5">
                    Concept &amp; Board Excellence
                  </p>
                </div>
              </div>
            </div>

            {/* Right Half: Circular photo with dashed amber ring + Horizontal rounded photo */}
            <div className="space-y-4 sm:space-y-5 pt-4">
              <div className="p-2 rounded-full border-2 border-dashed border-[#FDA31B] aspect-square mx-auto max-w-[230px] w-full">
                <div className="w-full h-full rounded-full overflow-hidden shadow-md">
                  <img
                    src={photo3}
                    alt="Classroom guidance at S.S.L Coaching"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="aspect-[4/3] rounded-[0_40px_40px_40px] overflow-hidden shadow-lg border border-slate-100">
                <img
                  src={photo5}
                  alt="S.S.L Coaching learning environment"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Structured Copy & Sub-Grid */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title={
                <>
                  Dedicated Academic{' '}
                  <span className="text-[#FDA31B]">Mentorship</span> in{' '}
                  {instituteConfig.contact.address.line2}
                </>
              }
              subtitle="A structured learning space designed for students of Khagaul and surrounding Patna neighbourhoods."
            />

            <p className="text-slate-600 leading-relaxed">
              Located conveniently at{' '}
              <strong className="text-[#0F2239]">
                {instituteConfig.contact.address.full}
              </strong>
              , {instituteConfig.identity.name} combines disciplined classroom
              instruction with approachable mentorship under{' '}
              <strong className="text-[#0F2239]">
                {instituteConfig.identity.director.name}
              </strong>
              .
            </p>

            {/* 2-Column Sub-Grid */}
            <div className="grid sm:grid-cols-12 gap-5 pt-2 items-stretch">
              {/* Left side: 2 Amber icon highlights + Action row */}
              <div className="sm:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FDA31B]/15 text-[#FDA31B] flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0F2239]">
                        NCERT &amp; Board Alignment
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        Structured notes and concept clarity for CBSE, BSEB, and
                        ICSE students.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FDA31B]/15 text-[#FDA31B] flex items-center justify-center shrink-0">
                      <ClipboardCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0F2239]">
                        Regular Assessments
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        Chapter-wise tests, doubt clearing, and timely updates
                        for parents.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#courses"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[24px_24px_24px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] shadow-md shadow-[#FDA31B]/20 transition-all"
                  >
                    <span>Explore Courses</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={instituteConfig.contact.telHref}
                    className="inline-flex items-center gap-2.5 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#116E63] text-white flex items-center justify-center group-hover:bg-[#0F2239] transition-colors">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-bold text-[#0F2239]">
                      {instituteConfig.contact.primaryPhone}
                    </span>
                  </a>
                </div>
              </div>

              {/* Right side: Soft gray callout box with decorative 99 quote mark */}
              <div className="sm:col-span-5 relative rounded-[24px_24px_24px_0] bg-[#F8F9FA] border border-slate-200/80 p-5 flex flex-col justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#116E63]">
                  Local Academic Focus
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mt-2 relative z-10">
                  Dedicated to building strong school and board fundamentals
                  with consistent testing, doubt resolution, and regular parent
                  communication.
                </p>
                <Quote
                  aria-hidden="true"
                  className="w-9 h-9 text-[#FDA31B]/30 self-end mt-2"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
