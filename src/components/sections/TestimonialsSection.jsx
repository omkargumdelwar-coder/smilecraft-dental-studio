import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/clinicData';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function TestimonialsSection({ sectionNumber = '06' }) {
  const [highlightIndex, setHighlightIndex] = useState(0);

  const visibleTestimonials = TESTIMONIALS.slice(0, 3);
  const handleCycle = (delta) => {
    setHighlightIndex((prev) => (prev + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="studio-section border-y border-forest/15 bg-beige"
    >
      <div className="studio-container">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            number={sectionNumber}
            eyebrow="Patient Reflections"
            title="What Our Patients"
            emphasis="Say"
            lead="Stories of calm consultations, unhurried care, and naturally crafted smiles from our Civil Lines studio."
            className="mb-0 sm:mb-0"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCycle(-1)}
              aria-label="Highlight previous patient story"
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 bg-ivory-elevated text-forest-rich transition-colors hover:border-gold hover:bg-forest-rich hover:text-gold-pale"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleCycle(1)}
              aria-label="Highlight next patient story"
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 bg-ivory-elevated text-forest-rich transition-colors hover:border-gold hover:bg-forest-rich hover:text-gold-pale"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleTestimonials.map((_, colIdx) => {
            const item = TESTIMONIALS[(highlightIndex + colIdx) % TESTIMONIALS.length];
            const isPrimary = colIdx === 0;
            return (
              <Reveal key={item.id} delay={colIdx * 80}>
                <blockquote
                  className={`flex h-full flex-col justify-between gap-6 rounded-xl border p-7 transition-all duration-400 hover:-translate-y-1 sm:p-8 ${
                    isPrimary
                      ? 'border-gold/55 bg-ivory-elevated shadow-card'
                      : 'border-forest/15 bg-ivory-elevated hover:border-gold/50'
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="inline-flex gap-1 text-gold-deep" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="rounded-full border border-forest/10 bg-ivory px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        {item.treatment}
                      </span>
                    </div>

                    <p className="font-serif text-[1.12rem] leading-[1.68] text-forest-rich">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="flex flex-wrap items-baseline justify-between gap-2 border-t border-forest/15 pt-4">
                    <strong className="text-sm font-semibold text-forest-rich">
                      {item.author}
                    </strong>
                    <span className="text-[0.72rem] uppercase tracking-[0.1em] text-ink-muted">
                      {item.location}
                    </span>
                  </footer>
                </blockquote>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
