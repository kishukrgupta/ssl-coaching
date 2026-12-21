import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, Instagram, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { galleryCategories, galleryData } from '../../data/galleryData';
import { instituteConfig } from '../../config/instituteConfig';

export function GallerySection() {
  const [activeCat, setActiveCat] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const items =
    activeCat === 'all'
      ? galleryData
      : galleryData.filter((g) => g.category === activeCat);

  const { instagram } = instituteConfig.social;

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus & Photo Gallery"
          title="Inside S.S.L Coaching"
          subtitle="Glimpses of our classroom teaching sessions, student mentorship, and daily academic environment in Khagaul."
        />

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {galleryCategories.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0A1628] text-[#F3D06B] shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
              className="group text-left rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-[#D4AF37]/70 hover:shadow-xl transition-all cursor-pointer flex flex-col"
            >
              {/* Edge-to-Edge Photo Frame */}
              <div className="relative aspect-[3/2] w-full bg-[#0A1628] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-lg font-bold text-[#0A1628]">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">{item.caption}</p>
              </div>
            </motion.button>
          ))}

          {/* Balanced 6th Tile: Instagram CTA */}
          {activeCat === 'all' && (
            <motion.a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.32, delay: 0.2 }}
              className="group rounded-2xl overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#0F213E] to-[#162D50] border border-[#D4AF37]/40 hover:border-[#F3D06B] p-6 sm:p-7 flex flex-col justify-between text-white shadow-md hover:shadow-xl transition-all min-h-[260px]"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-[#F3D06B]" />
                </div>
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#0A1628] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-widest text-[#F3D06B] font-semibold">
                  {instagram.handle}
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-1.5 group-hover:text-[#F3D06B] transition-colors">
                  See More Classroom Moments on Instagram
                </h3>
                <p className="text-xs text-slate-300 mt-2">
                  Follow us for daily study reels, announcements, and student highlights.
                </p>
              </div>
            </motion.a>
          )}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-2xl w-full rounded-2xl bg-white overflow-hidden shadow-2xl border border-[#D4AF37]/40"
              >
                <div className="flex items-center justify-between px-5 py-4 bg-[#0A1628] text-white">
                  <h4 className="font-display text-lg font-bold">
                    {selectedItem.title}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    aria-label="Close gallery preview"
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="aspect-[16/10] bg-[#060E1C] flex items-center justify-center">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-5 bg-slate-50 flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-700">{selectedItem.caption}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#0A1628] text-white cursor-pointer shrink-0"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
