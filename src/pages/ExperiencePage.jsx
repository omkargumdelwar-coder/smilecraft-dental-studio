import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TECHNOLOGY_ITEMS } from '../data/clinicData';
import { PageHero } from '../components/ui/PageHero';
import { ExperienceJourneySection } from '../components/sections/ExperienceJourneySection';
import { GallerySection } from '../components/sections/GallerySection';
import { SmileMatcher } from '../components/sections/SmileMatcher';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';
import { BookingSection } from '../components/sections/BookingSection';
import { useStudio } from '../context/StudioContext';

export function ExperiencePage() {
  const { requestConsultation } = useStudio();

  return (
    <>
      <PageHero
        eyebrow="Patient Journey & Suites"
        title="Crafted Around"
        emphasis="Quiet Restoration."
        subtitle="Explore our travertine suites, calm sensory hospitality, digital diagnostic instrumentation, and four-stage unhurried care experience."
        breadcrumbs={[{ label: 'Experience' }]}
        actions={
          <button
            type="button"
            onClick={() => requestConsultation({})}
            className="btn-luxury btn-gold"
          >
            <span>Reserve Your Visit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      <ExperienceJourneySection sectionNumber="01" />

      {/* Technology & Sensory Standards */}
      <section className="studio-section border-b border-forest/15 bg-beige">
        <div className="studio-container">
          <SectionHeader
            number="02"
            eyebrow="Clinical Architecture"
            title="Technology With a"
            emphasis="Human Touch"
            lead="Precision instruments chosen to reduce chair time, avoid messy impressions, and keep every suite tranquil."
            split
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECHNOLOGY_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="h-full rounded-xl border border-forest/15 bg-ivory-elevated p-7 sm:p-8">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    {item.subtitle}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-forest-rich">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.75] text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GallerySection sectionNumber="03" showFilter showAll />
      <SmileMatcher />
      <BookingSection sectionNumber="04" />
    </>
  );
}
