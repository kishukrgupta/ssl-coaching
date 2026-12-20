import { motion } from 'framer-motion';
import { Instagram, ExternalLink, Video, BookOpen, Bell } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { PlaceholderBadge } from '../common/PlaceholderBadge';
import { instituteConfig } from '../../config/instituteConfig';

const instagramPreviewSlots = [
  {
    icon: Video,
    title: 'Classroom & Concept Reels',
    subtitle: 'Short topic explainers & study tips',
  },
  {
    icon: Bell,
    title: 'Batch & Exam Announcements',
    subtitle: 'Schedule updates & important dates',
  },
  {
    icon: BookOpen,
    title: 'Notes & Question Highlights',
    subtitle: 'Quick revision prompts for students',
  },
];

export function InstagramSection() {
  const { instagram } = instituteConfig.social;

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0A1628] via-[#0F213E] to-[#162D50] text-white p-7 sm:p-10 lg:p-12 border border-[#D4AF37]/30 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionHeading
                align="left"
                light
                eyebrow="Instagram Integration"
                title={`Connect with ${instagram.handle}`}
                subtitle="Follow our official Instagram handle for study reels, batch updates, and academic announcements."
              />

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0A1628] hover:brightness-105 shadow-md transition-all"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Follow {instagram.handle}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                {instagram.isProvisional && (
                  <PlaceholderBadge text="Handle Provisional" dark />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
              {instagramPreviewSlots.map((slot, idx) => {
                const Icon = slot.icon;
                return (
                  <motion.a
                    key={slot.title}
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="group rounded-2xl bg-white/[0.06] border border-white/15 p-5 hover:border-[#D4AF37]/60 hover:bg-white/[0.1] transition-all flex flex-col justify-between"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#F3D06B]" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white group-hover:text-[#F3D06B] transition-colors">
                        {slot.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        {slot.subtitle}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
