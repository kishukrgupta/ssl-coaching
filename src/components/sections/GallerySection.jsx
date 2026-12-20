import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Maximize2, X, FolderOpen } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { PlaceholderBadge } from '../common/PlaceholderBadge';
import { galleryCategories, galleryData } from '../../data/galleryData';

export function GallerySection() {
  const [activeCat, setActiveCat] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const items =
    activeCat === 'all'
      ? galleryData
      : galleryData.filter((g) => g.category === activeCat);

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus & Photo Gallery"
          title="Inside S.S.L Coaching"
          subtitle="Dedicated local photo slots prepared for authentic classroom, campus, and award photographs provided by the owner."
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
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group text-left rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-[#D4AF37]/70 hover:shadow-xl transition-all cursor-pointer"
            >
              {/* Visual Frame */}
              <div className="relative aspect-[3/2] bg-gradient-to-br from-[#0A1628] via-[#0F213E] to-[#162D50] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <ImageIcon className="w-6 h-6 text-[#F3D06B]" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D06B]">
                      Photo Placeholder
                    </p>
                    <p className="text-[11px] text-slate-300 mt-1 max-w-[220px]">
                      {item.placeholderHint}
                    </p>
                    <span className="mt-2 px-2 py-0.5 rounded bg-white/10 text-[10px] text-slate-300">
                      Recommended: {item.recommendedSize}
                    </span>
                  </>
                )}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-display text-lg font-bold text-[#0A1628]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-xl w-full rounded-2xl bg-white overflow-hidden shadow-2xl border border-[#D4AF37]/40"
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

                <div className="aspect-[16/10] bg-gradient-to-br from-[#0A1628] to-[#162D50] flex flex-col items-center justify-center p-6 text-center text-white">
                  {selectedItem.image ? (
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <>
                      <FolderOpen className="w-12 h-12 text-[#F3D06B] mb-3" />
                      <PlaceholderBadge text="Awaiting Owner Photograph" dark />
                      <p className="text-sm text-slate-200 mt-3 max-w-md">
                        {selectedItem.placeholderHint}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Suggested resolution: {selectedItem.recommendedSize}
                      </p>
                    </>
                  )}
                </div>

                <div className="p-5 bg-slate-50 flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-700">{selectedItem.caption}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#0A1628] text-white cursor-pointer"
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
