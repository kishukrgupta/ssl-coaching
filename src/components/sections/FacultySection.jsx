import { motion } from 'framer-motion';
import { Award, User, Quote, Sparkles } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { PlaceholderBadge } from '../common/PlaceholderBadge';
import { instituteConfig } from '../../config/instituteConfig';
import { facultyData } from '../../data/facultyData';
import directorPhoto from '../../assets/photos/director-pankaj-mehta.png';

export function FacultySection() {
  const { director } = instituteConfig.identity;

  return (
    <section id="faculty" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Leadership & Faculty"
          title="Guided by Dedicated Mentorship"
          subtitle="Authentic faculty profiles and portrait photographs will be published here after verification from the institute."
        />

        {/* Featured Director Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-3xl bg-gradient-to-br from-[#0A1628] via-[#0F213E] to-[#0A1628] text-white p-7 sm:p-10 border border-[#D4AF37]/35 shadow-2xl"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Director Portrait */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-[#D4AF37]/70 shadow-xl shadow-black/40 bg-[#060E1C]">
                <img
                  src={directorPhoto}
                  alt={`${director.name} — ${director.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Director Details */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-semibold text-[#F3D06B]">
                  <Award className="w-3.5 h-3.5" />
                  {director.role}
                </span>
                {director.isProvisional && (
                  <PlaceholderBadge text="Provisional Profile" dark />
                )}
              </div>

              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  {director.name}
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  {director.qualificationPlaceholder}
                </p>
              </div>

              <div className="relative pl-5 border-l-2 border-[#D4AF37]/60 py-1">
                <Quote className="w-5 h-5 text-[#D4AF37]/60 mb-1" />
                <p className="text-slate-200 leading-relaxed italic">
                  &ldquo;{director.message}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Faculty Placeholders Grid */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {facultyData.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#0A1628] border border-[#D4AF37]/40 flex items-center justify-center text-[#F3D06B] font-display text-xl font-bold">
                    {member.initials || <User className="w-6 h-6" />}
                  </div>
                  <PlaceholderBadge text="Faculty Slot" />
                </div>

                <h4 className="font-display text-lg font-bold text-[#0A1628]">
                  {member.name}
                </h4>
                <p className="text-xs font-semibold text-[#B8911F] mt-1 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {member.subject}
                </p>
                <p className="text-sm text-slate-600 mt-3">{member.role}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-500">
                {member.experience}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
