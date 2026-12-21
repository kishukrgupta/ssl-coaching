import { motion } from 'framer-motion';
import { GraduationCap, BookMarked, ClipboardCheck, Users } from 'lucide-react';
import bgPhoto from '../../assets/photos/photo-4.webp';

const highlightItems = [
  {
    icon: GraduationCap,
    title: 'Classes 6 – 12',
    subtitle: 'Foundation to Senior Secondary',
  },
  {
    icon: BookMarked,
    title: 'CBSE · BSEB · ICSE',
    subtitle: 'Aligned School & Board Prep',
  },
  {
    icon: ClipboardCheck,
    title: 'Regular Tests',
    subtitle: 'Chapter-wise & Model Evaluations',
  },
  {
    icon: Users,
    title: 'Small Batches',
    subtitle: 'Personalised Doubt Clearing',
  },
];

export function TealHighlightStrip() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-16 bg-[#116E63] text-white">
      {/* Background Classroom Photo + Deep Teal Translucent Overlay */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <img
          src={bgPhoto}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-[#116E63]/88" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {highlightItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex flex-col items-center text-center space-y-3"
              >
                <div className="w-16 h-16 rounded-[22px_22px_22px_0] bg-[#FDA31B] text-[#0F2239] flex items-center justify-center shadow-lg shadow-black/15">
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
