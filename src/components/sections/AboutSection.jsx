import { motion } from 'framer-motion';
import {
  Compass,
  ClipboardCheck,
  Users,
  MessageSquareHeart,
  MapPin,
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { PlaceholderBadge } from '../common/PlaceholderBadge';
import { instituteConfig } from '../../config/instituteConfig';

const pillars = [
  {
    icon: Compass,
    title: 'Concept-First Teaching',
    description:
      'Every topic is built from fundamental principles so students understand the "why" behind every formula and concept.',
  },
  {
    icon: ClipboardCheck,
    title: 'Regular Tests & Feedback',
    description:
      'Periodic chapter tests and board-pattern evaluations help identify weak areas early and build exam confidence.',
  },
  {
    icon: Users,
    title: 'Focused Batch Attention',
    description:
      'Disciplined classroom environment where every student is encouraged to ask questions and clear doubts directly.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Parent Progress Updates',
    description:
      'Transparent communication with parents regarding attendance, test performance, and classroom discipline.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <SectionHeading
              align="left"
              eyebrow="About The Institute"
              title={`Dedicated Academic Mentorship in ${instituteConfig.contact.address.line2}`}
              subtitle="A structured learning space designed for students of Khagaul and surrounding Patna neighbourhoods."
            />

            <p className="text-slate-600 leading-relaxed">
              Located conveniently at{' '}
              <strong className="text-[#0A1628]">
                {instituteConfig.contact.address.full}
              </strong>
              , {instituteConfig.identity.name} aims to combine disciplined
              classroom instruction with approachable mentorship under{' '}
              <strong className="text-[#0A1628]">
                {instituteConfig.identity.director.name}
              </strong>
              .
            </p>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F213E] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Institute Profile Note
                </span>
                <PlaceholderBadge text="Provisional Content" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Founding year, exact classroom capacity, and full academic
                history will be added here once confirmed by the institute owner.
              </p>
            </div>
          </motion.div>

          {/* Right 2x2 Pillars Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl bg-slate-50/80 border border-slate-200/90 p-6 hover:bg-white hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#0A1628]/5 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0A1628] text-[#F3D06B] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A1628]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
