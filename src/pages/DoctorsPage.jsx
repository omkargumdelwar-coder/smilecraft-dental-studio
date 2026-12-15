import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { DoctorsShowcase } from '../components/sections/DoctorsShowcase';
import { Reveal } from '../components/ui/Reveal';
import { BookingSection } from '../components/sections/BookingSection';
import { useStudio } from '../context/StudioContext';

export function DoctorsPage() {
  const { requestConsultation } = useStudio();

  return (
    <>
      <PageHero
        eyebrow="Clinical Leadership"
        title="Specialists Dedicated to"
        emphasis="Calm Mastery."
        subtitle="Our multi-disciplinary team brings together aesthetic prosthodontics, clear aligner orthodontics, and guided implantology under one serene studio roof."
        breadcrumbs={[{ label: 'Our Doctors' }]}
        actions={
          <button
            type="button"
            onClick={() => requestConsultation({})}
            className="btn-luxury btn-gold"
          >
            <span>Book With a Specialist</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      <DoctorsShowcase sectionNumber="01" showExtendedInfo />

      {/* Collaborative Case Review Section */}
      <section className="studio-section border-y border-forest/15 bg-beige">
        <div className="studio-container max-w-4xl text-center">
          <Reveal>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">
              Collaborative Case Planning
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.5vw,2.8rem)] font-medium text-forest-rich">
              Three Perspectives. <em className="italic text-forest-soft">One Cohesive Plan.</em>
            </h2>
            <p className="mt-4 text-[1rem] leading-[1.8] text-ink-muted">
              Complex smile transformations often touch alignment, gum symmetry, and porcelain
              aesthetics together. At Ainchwar Dental Clinic, our cosmetic lead, orthodontist, and surgical
              specialist review complex cases collaboratively so every step respects long-term tooth
              biology before aesthetics are finalized.
            </p>
          </Reveal>
        </div>
      </section>

      <BookingSection sectionNumber="02" />
    </>
  );
}
