import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Expand, X } from 'lucide-react';
import aboutMachineryImg from '../assets/images/about-machinery.jpg';
import powerTillerImg from '../assets/images/service-power-tiller.jpg';
import weederImg from '../assets/images/service-weeder.jpg';
import oilEngineImg from '../assets/images/service-oil-engine.png';
import specialMachineImg from '../assets/images/service-special-machine.jpg';
import stoneCutterImg from '../assets/images/service-stone-cutter.jpg';
import { useLanguage } from '../i18n/LanguageContext';

const categories = [
  'All',
  'Agricultural Machinery',
  'Engine Repairs',
  'Special Purpose Machines',
  'Stone Cutting Machines',
  'Workshop',
] as const;

type GalleryCategory = (typeof categories)[number];

interface GalleryAsset {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
}

const galleryAssets: GalleryAsset[] = [
  {
    id: 'gal-1',
    category: 'Agricultural Machinery',
    image: powerTillerImg,
    alt: 'Agricultural power tiller positioned for engine and rotary assembly inspection',
  },
  {
    id: 'gal-2',
    category: 'Agricultural Machinery',
    image: weederImg,
    alt: 'Walk-behind agricultural power weeder with curved steel tines',
  },
  {
    id: 'gal-3',
    category: 'Engine Repairs',
    image: oilEngineImg,
    alt: 'Cast-iron stationary diesel oil engine mounted on a steel repair stand',
  },
  {
    id: 'gal-4',
    category: 'Special Purpose Machines',
    image: specialMachineImg,
    alt: 'Special-purpose industrial machine frame with hydraulic lines and pulley drive',
  },
  {
    id: 'gal-5',
    category: 'Stone Cutting Machines',
    image: stoneCutterImg,
    alt: 'Heavy-duty stone cutting machine with circular diamond blade and guide rails',
  },
  {
    id: 'gal-6',
    category: 'Workshop',
    image: aboutMachineryImg,
    alt: 'Machined steel gears, bearings, and micrometer on workshop workbench',
  },
];

export function Gallery() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryAsset | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? galleryAssets
      : galleryAssets.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectedCopy = selectedItem ? t.gallery.items[selectedItem.id] : undefined;

  return (
    <section
      id="gallery"
      className="relative border-t border-white/5 bg-[#191D20] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-[#FF6B1A]/30 bg-[#22272B] px-3 py-1 text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.gallery.badge}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl">
              {t.gallery.titleStart}{' '}
              <span className="text-[#FF6B1A]">{t.gallery.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#A8ADB2] sm:text-sm">{t.gallery.demoNote}</p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] touch-manipulation rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] sm:text-sm ${
                  isActive
                    ? 'accent-gradient text-[#101214] shadow-md shadow-[#FF6B1A]/20'
                    : 'border border-white/10 bg-[#22272B] text-[#A8ADB2] hover:border-[#FF6B1A]/40 hover:text-[#F5F5F5]'
                }`}
              >
                {t.gallery.categories[category] ?? category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((item) => {
            const itemCopy = t.gallery.items[item.id];
            return (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={itemCopy?.title ?? item.id}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#22272B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/30 to-transparent opacity-85" />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-md bg-[#101214]/80 text-[#F5F5F5] opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4 text-[#FF9D45]" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-semibold tracking-wider text-[#FF9D45] uppercase">
                    {t.gallery.categories[item.category] ?? item.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#F5F5F5]">
                    {itemCopy?.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCopy?.title ?? selectedItem.id}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-white/15 bg-[#191D20] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-[#101214]/90 text-[#F5F5F5] border border-white/15 hover:border-[#FF6B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="max-h-[70vh] w-full object-contain bg-[#101214]"
              />

              <div className="border-t border-white/10 p-5">
                <span className="text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
                  {t.gallery.categories[selectedItem.category] ?? selectedItem.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                  {selectedCopy?.title}
                </h3>
                <p className="mt-1 text-sm text-[#A8ADB2]">{selectedCopy?.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
