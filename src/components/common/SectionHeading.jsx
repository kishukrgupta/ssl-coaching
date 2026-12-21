import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  icon: Icon = BookOpen,
}) {
  const alignment =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.32 }}
      className={`flex flex-col max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase mb-2.5 ${
            light ? 'text-[#FDA31B]' : 'text-[#FDA31B]'
          }`}
        >
          <Icon className="w-4 h-4 shrink-0" />
          <span className="border-b-2 border-[#FDA31B] pb-0.5">{eyebrow}</span>
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${
          light ? 'text-white' : 'text-[#0F2239]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
