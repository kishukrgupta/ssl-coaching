import { motion } from 'framer-motion';
import { Award, Users } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { instituteConfig } from '../../config/instituteConfig';
import { facultyData } from '../../data/facultyData';
import directorPhoto from '../../assets/photos/director-pankaj-mehta.png';

export function FacultySection() {
  const { director } = instituteConfig.identity;

  return (
    <section id="faculty" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Faculty"
          icon={Users}
          title={
            <>
              Meet Our{' '}
              <span className="text-[#FDA31B]">Director &amp; Faculty</span>
            </>
          }
          subtitle="Experienced academic guidance focused on conceptual clarity, discipline, and individual student growth."
        />

        {/* Balanced 4-Column Card Row */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Card 1: Director Pankaj Mehta */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.32 }}
            className="group rounded-[28px_28px_28px_0] bg-white border-2 border-[#FDA31B]/70 shadow-lg shadow-slate-900/5 overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/4.2] bg-[#0F2239] overflow-hidden relative">
              <img
                src={directorPhoto}
                alt={`${director.name} — ${director.role}`}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-[14px_14px_14px_0] bg-[#FDA31B] text-[#0F2239] text-[11px] font-bold shadow">
                <Award className="w-3.5 h-3.5" />
                {director.role}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F2239]">
                  {director.name}
                </h3>
                <p className="text-xs font-semibold text-[#116E63] mt-1">
                  {instituteConfig.identity.name} • Khagaul
                </p>
                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                  {director.message}
                </p>
              </div>
            </div>
          </motion.article>

          {/* Cards 2–4: Faculty Members */}
          {facultyData.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.32, delay: (idx + 1) * 0.05 }}
              className="group rounded-[28px_28px_28px_0] bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 overflow-hidden flex flex-col hover:border-[#116E63]/50 transition-all"
            >
              <div className="aspect-[4/4.2] bg-gradient-to-br from-[#116E63] to-[#0F2239] flex flex-col items-center justify-center p-6 text-center relative">
                <div className="w-24 h-24 rounded-full bg-white/10 border-2 border-dashed border-[#FDA31B] flex items-center justify-center text-[#FDA31B] font-display text-3xl font-bold shadow-inner">
                  {member.initials}
                </div>
                <span className="mt-3 px-3 py-1 rounded-[14px_14px_14px_0] bg-white/15 text-white text-[11px] font-semibold">
                  {member.subject}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F2239]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#116E63] mt-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    {member.experience}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
