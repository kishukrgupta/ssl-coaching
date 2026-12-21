import { Trophy, Award, Sparkles, Instagram, ExternalLink } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { achievementsData } from '../../data/achievementsData';
import { instituteConfig } from '../../config/instituteConfig';

function AchievementCard({ item }) {
  return (
    <div className="w-[300px] sm:w-[330px] shrink-0 rounded-[24px_24px_24px_0] bg-white text-[#0F2239] p-5 shadow-xl border border-white/15 hover:-translate-y-0.5 transition-transform">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[12px_12px_12px_0] bg-[#FDA31B] text-[#0F2239] text-xs font-bold">
          <Trophy className="w-3.5 h-3.5" />
          {item.scoreBadge}
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#116E63]/10 text-[#116E63] text-[10px] font-bold uppercase tracking-wider">
          Sample Preview
        </span>
      </div>

      <div className="flex items-center gap-3.5 mb-3.5">
        <div className="w-13 h-13 rounded-full bg-[#116E63] text-white flex items-center justify-center shrink-0 font-display text-lg font-bold border-2 border-[#FDA31B]">
          {item.initials}
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-[#0F2239] leading-snug">
            {item.studentName}
          </h3>
          <p className="text-xs font-semibold text-[#116E63] mt-0.5 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 shrink-0 text-[#FDA31B]" />
            <span>{item.examClass}</span>
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
        {item.remark}
      </p>
    </div>
  );
}

export function AchievementsMarquee() {
  const trackItems = [...achievementsData, ...achievementsData];
  const { instagram } = instituteConfig.social;

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 bg-[#0F2239] text-white overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionHeading
          light
          icon={Trophy}
          eyebrow="Student Achievements"
          title={
            <>
              Merit &amp; <span className="text-[#FDA31B]">Toppers Wall</span>
            </>
          }
          subtitle="Celebrating academic dedication and board exam excellence. Hover or tap any card to pause."
        />
      </div>

      {/* Marquee Track */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#0F2239] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#0F2239] to-transparent z-10"
        />

        <div className="animate-marquee-rtl gap-5 px-4">
          {trackItems.map((item, index) => (
            <AchievementCard key={`${item.id}-${index}`} item={item} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 text-center">
        <p className="inline-flex items-center gap-2 text-xs text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-[#FDA31B]" />
          <span>
            Sample preview cards — ready to showcase verified S.S.L Coaching
            board toppers and merit holders.
          </span>
        </p>
      </div>

      {/* Integrated Instagram Highlight Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="rounded-[28px_28px_28px_0] bg-white/8 border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-[20px_20px_20px_0] bg-[#FDA31B] text-[#0F2239] flex items-center justify-center shrink-0 shadow-lg">
              <Instagram className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FDA31B]">
                Official Instagram
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                Connect with {instagram.handle}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Follow for classroom reels, batch updates, study tips, and exam
                announcements.
              </p>
            </div>
          </div>

          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[24px_24px_24px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] shadow-lg transition-all shrink-0"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {instagram.handle}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
