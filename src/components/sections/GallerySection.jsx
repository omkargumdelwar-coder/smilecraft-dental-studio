import React, { useMemo, useState } from 'react';
import { GALLERY_ITEMS } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const GALLERY_CATEGORIES = ['All Spaces', 'Treatment Suites', 'Clinical Craft', 'Hospitality', 'Consultation'];

export function GallerySection({ sectionNumber = '05', showFilter = false, showAll = false }) {
  const [activeCategory, setActiveCategory] = useState('All Spaces');
  const { openLightbox } = useStudio();

  const displayedItems = useMemo(() => {
    const base = showAll ? GALLERY_ITEMS : GALLERY_ITEMS.slice(0, 4);
    if (!showFilter || activeCategory === 'All Spaces') return base;
    return base.filter((item) => item.category === activeCategory);
  }, [activeCategory, showFilter, showAll]);

  return (
    <section id="gallery" className="studio-section bg-ivory">
      <div className="studio-container">
        <SectionHeader
          number={sectionNumber}
          eyebrow="The Studio Gallery"
          title="Inside"
          emphasis="Ainchwar Dental Clinic"
          lead="Architectural travertine, brushed champagne brass, and botanical forest accents shape a restorative clinical space."
          split
          className="mb-8 sm:mb-10"
        />

        {showFilter && (
          <div className="mb-8 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                    active
                      ? 'border-forest-rich bg-forest-rich text-ivory'
                      : 'border-forest/15 bg-ivory-elevated text-forest-rich hover:border-gold-deep'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedItems.map((item, idx) => {
            const masterIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
            const isWide = item.wide && activeCategory === 'All Spaces';

            return (
              <Reveal
                key={item.id}
                delay={idx * 70}
                className={isWide ? 'sm:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(masterIndex >= 0 ? masterIndex : 0)}
                  aria-label={`View larger photo: ${item.caption}`}
                  className="group relative block h-full w-full overflow-hidden rounded-xl border border-forest/15 bg-beige text-left"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-[260px] w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04] sm:h-[340px] lg:h-[370px]"
                  />
                  <span className="absolute inset-0 flex items-end justify-between gap-4 bg-gradient-to-b from-transparent via-transparent to-forest-deep/85 p-5 text-ivory sm:p-6">
                    <span>
                      <span className="mb-1 block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                        {item.category}
                      </span>
                      <span className="font-serif text-[1.05rem] text-ivory sm:text-[1.12rem]">
                        {item.caption}
                      </span>
                    </span>
                    <span className="shrink-0 border-b border-gold/50 pb-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-pale">
                      View Full
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
