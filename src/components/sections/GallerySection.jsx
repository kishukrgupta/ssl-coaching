import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, Camera } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { galleryCategories, galleryData } from '../../data/galleryData';

function GalleryTile({ item, onSelect, className = '', delay = 0 }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item)}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.32, delay }}
      className={`group relative text-left rounded-[24px_24px_24px_0] overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer bg-slate-100 ${className}`}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2239]/85 via-[#0F2239]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <Maximize2 className="w-4 h-4" />
      </div>
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
        <h3 className="font-display text-lg font-bold leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-slate-200 mt-0.5 line-clamp-1">
          {item.caption}
        </p>
      </div>
    </motion.button>
  );
}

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
          eyebrow="Gallery"
          icon={Camera}
          title={
            <>
              Our <span className="text-[#FDA31B]">Photo Gallery</span>
            </>
          }
          subtitle="Real glimpses of our classroom teaching sessions, student mentorship, and daily academic environment in Khagaul."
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
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#116E63] text-white shadow-md'
                    : 'bg-[#F8F9FA] text-[#0F2239] border border-slate-200 hover:border-[#FDA31B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Balanced Masonry Grid (No Orphan Slot) */}
        {activeCat === 'all' && items.length === 5 ? (
          <div className="mt-10 grid lg:grid-cols-3 gap-5">
            {/* Column 1: 2 stacked photos */}
            <div className="grid gap-5">
              <GalleryTile
                item={items[0]}
                onSelect={setSelectedItem}
                className="aspect-[4/3]"
                delay={0}
              />
              <GalleryTile
                item={items[1]}
                onSelect={setSelectedItem}
                className="aspect-[4/3]"
                delay={0.05}
              />
            </div>

            {/* Column 2: 2 stacked photos */}
            <div className="grid gap-5">
              <GalleryTile
                item={items[2]}
                onSelect={setSelectedItem}
                className="aspect-[4/3]"
                delay={0.08}
              />
              <GalleryTile
                item={items[3]}
                onSelect={setSelectedItem}
                className="aspect-[4/3]"
                delay={0.12}
              />
            </div>

            {/* Column 3: 1 tall featured photo matching full height */}
            <GalleryTile
              item={items[4]}
              onSelect={setSelectedItem}
              className="aspect-[4/3] lg:aspect-auto lg:h-full"
              delay={0.15}
            />
          </div>
        ) : (
          <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {items.map((item, idx) => (
              <GalleryTile
                key={item.id}
                item={item}
                onSelect={setSelectedItem}
                className="aspect-[4/3]"
                delay={idx * 0.05}
              />
            ))}
          </div>
        )}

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
                className="max-w-2xl w-full rounded-[24px_24px_24px_0] bg-white overflow-hidden shadow-2xl border border-[#FDA31B]/40"
              >
                <div className="flex items-center justify-between px-5 py-4 bg-[#0F2239] text-white">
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

                <div className="aspect-[16/10] bg-[#0A1829] flex items-center justify-center">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-5 bg-[#F8F9FA] flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-700">{selectedItem.caption}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-[14px_14px_14px_0] text-xs font-bold bg-[#FDA31B] text-[#0F2239] cursor-pointer shrink-0"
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
