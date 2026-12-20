import { Trophy, Award, Sparkles, UserCheck } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { achievementsData } from '../../data/achievementsData';

function AchievementCard({ item }) {
  return (
    <div className="w-[300px] sm:w-[330px] shrink-0 rounded-2xl bg-gradient-to-b from-[#0F213E] to-[#081222] border border-[#D4AF37]/30 p-5 text-white shadow-lg hover:border-[#F3D06B]/70 transition-colors">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[11px] font-semibold text-[#F3D06B]">
          <Trophy className="w-3 h-3" />
          {item.slotLabel}
        </span>
        <span className="px-2.5 py-1 rounded-md bg-white/10 text-[11px] font-semibold text-slate-200">
          {item.scoreBadge}
        </span>
      </div>

      {/* Student Photo Placeholder (No fake student portraits) */}
      <div className="flex items-center gap-3.5 mb-4">
        <div className="w-14 h-14 rounded-xl bg-[#162D50] border border-dashed border-[#D4AF37]/50 flex items-center justify-center shrink-0">
          {item.image ? (
            <img
              src={item.image}
              alt={item.studentName}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <UserCheck className="w-6 h-6 text-[#F3D06B]/80" />
          )}
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white leading-snug">
            {item.studentName}
          </h3>
          <p className="text-xs text-[#F3D06B] mt-0.5 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>{item.examClass}</span>
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-3">
        {item.remark}
      </p>
    </div>
  );
}

export function AchievementsMarquee() {
  // Duplicate items to create a seamless infinite right-to-left loop
  const trackItems = [...achievementsData, ...achievementsData];

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 bg-[#0A1628] text-white overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionHeading
          light
          eyebrow="Student Achievements Showcase"
          title="Merit & Toppers Wall"
          subtitle="Automatically scrolling achievement cards (right to left). Hover or tap to pause. Authentic student results and photos will be populated once verified by the owner."
        />
      </div>

      {/* Marquee Track */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        {/* Edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#0A1628] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#0A1628] to-transparent z-10"
        />

        <div className="animate-marquee-rtl gap-5 px-4">
          {trackItems.map((item, index) => (
            <AchievementCard key={`${item.id}-${index}`} item={item} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center">
        <p className="inline-flex items-center gap-2 text-xs text-slate-400">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>
            Strict Authenticity Policy: Zero fabricated scores or stock student
            portraits — ready for verified S.S.L Coaching results.
          </span>
        </p>
      </div>
    </section>
  );
}
