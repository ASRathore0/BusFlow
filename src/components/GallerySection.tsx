import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/business';
import { SectionHeading } from './SectionHeading';

type GalleryCategory = 'All' | GalleryItem['category'];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Coaches & Buses',
  'Tempo Travellers',
  'Interiors',
  'Weddings & Groups',
];

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#F4F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="Coaches, Tempo Travellers &amp; Interiors"
          subtitle="Browse exterior profiles, passenger seating cabins, and group travel setups across our vehicle categories."
          align="center"
        />

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setCategory(tab);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#101B2B] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-[#101B2B]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 text-left shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64F]"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-85 group-hover:opacity-95 transition-opacity"
                style={{
                  background:
                    'linear-gradient(to top, rgba(16, 27, 43, 0.88) 0%, rgba(16, 27, 43, 0.2) 50%, transparent 100%)',
                }}
              />
              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D6A64F]">
                  {item.category}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#101B2B]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#101B2B] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-xl bg-[#101B2B]/80 hover:bg-[#D6A64F] text-white hover:text-[#101B2B] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black flex items-center justify-center">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="w-full max-h-[72vh] object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#101B2B]/80 hover:bg-[#D6A64F] text-white hover:text-[#101B2B] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#101B2B]/80 hover:bg-[#D6A64F] text-white hover:text-[#101B2B] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#101B2B]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D6A64F]">
                    {activeItem.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">{activeItem.title}</h3>
                  <p className="text-sm text-slate-300 mt-1">{activeItem.caption}</p>
                </div>
                <span className="text-xs font-medium text-slate-400 shrink-0">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
