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
    <section id="courses" className="py-20 sm:py-24 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Courses & Class-Wise Education"
          title="Structured Batches for Every Academic Stage"
          subtitle="Explore our class-wise learning tracks tailored for school excellence and board exam readiness."
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {courseCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0A1628] text-[#F3D06B] shadow-md shadow-[#0A1628]/15'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]/60 hover:text-[#0A1628]'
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
              className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 min-h-[28px]">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F213E] min-w-0">
                    <Layers className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{course.boards}</span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 bg-[#0A1628]/5 text-[#0F213E] border border-[#D4AF37]/40">
                    {course.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0A1628]">
                  {course.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {course.description}
                </p>

                {/* Subjects */}
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Subjects Covered
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {course.subjects.map((sub) => (
                      <span
                        key={sub}
                        className="px-3 py-1 rounded-lg bg-[#0A1628]/5 text-[#0F213E] text-xs font-medium border border-[#0A1628]/10"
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
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Fee structure: On enquiry
                </span>
                <a
                  href="#admission"
                  onClick={() => onSelectCourse?.(course.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#0A1628] text-white hover:bg-[#162D50] transition-colors"
                >
                  <span>Enquire for Batch</span>
                  <ArrowRight className="w-4 h-4 text-[#F3D06B]" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
