import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { courseCategories, coursesData } from '../../data/coursesData';

export function CoursesSection({ onSelectCourse }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCourses =
    activeCategory === 'all'
      ? coursesData
      : coursesData.filter((c) => c.category === activeCategory);

  return (
    <section id="courses" className="py-20 sm:py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Courses"
          title={
            <>
              Let&apos;s Check Our{' '}
              <span className="text-[#FDA31B]">Courses &amp; Batches</span>
            </>
          }
          subtitle="Explore our class-wise learning tracks tailored for school excellence and board exam readiness."
        />

        {/* Pill Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {courseCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#116E63] text-white shadow-md shadow-[#116E63]/25'
                    : 'bg-white text-[#0F2239] border border-slate-200 hover:border-[#FDA31B] hover:text-[#116E63]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Courses Grid */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {filteredCourses.map((course, idx) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-[28px_28px_28px_0] bg-white border border-slate-100 overflow-hidden shadow-md shadow-slate-900/5 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <div>
                {/* Top Accent Header Band */}
                <div className="bg-[#0F2239] px-6 py-3.5 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200 min-w-0">
                    <Layers className="w-4 h-4 text-[#FDA31B] shrink-0" />
                    <span className="truncate">{course.boards}</span>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-[12px_12px_12px_0] text-[11px] font-bold whitespace-nowrap shrink-0 bg-[#FDA31B] text-[#0F2239]">
                    {course.badge}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-[#0F2239]">
                    {course.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Subjects */}
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#116E63] mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#FDA31B]" />
                      Subjects Covered
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {course.subjects.map((sub) => (
                        <span
                          key={sub}
                          className="px-3 py-1 rounded-full bg-[#F8F9FA] text-[#0F2239] text-xs font-semibold border border-slate-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#116E63] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 bg-[#F8F9FA] border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Fee structure: On enquiry
                </span>
                <a
                  href="#admission"
                  onClick={() => onSelectCourse?.(course.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[18px_18px_18px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
