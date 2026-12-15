import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_TRUST_PILLARS, IMAGES } from '../data/clinicData';
import { useStudio } from '../context/StudioContext';
import { AboutPreviewSection } from '../components/sections/AboutPreviewSection';
import { ServicesShowcase } from '../components/sections/ServicesShowcase';
import { DoctorsShowcase } from '../components/sections/DoctorsShowcase';
import { SmileMatcher } from '../components/sections/SmileMatcher';
import { ExperienceJourneySection } from '../components/sections/ExperienceJourneySection';
import { GallerySection } from '../components/sections/GallerySection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { BookingSection } from '../components/sections/BookingSection';

export function HomePage() {
  const { requestConsultation } = useStudio();

  return (
    <>
      {/* Full-Screen Editorial Hero */}
      <section
        id="home"
        aria-label="Welcome to SmileCraft Dental Studio"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep pt-24 text-ivory sm:pt-28"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <picture className="block h-full w-full">
            <source media="(max-width: 767px)" srcSet={IMAGES.heroClinicMobile} />
            <img
              ref={(el) => {
                if (el) el.fetchPriority = 'high';
              }}
              src={IMAGES.heroClinic}
              alt="Luxury boutique dental clinic suite with travertine stone walls and fluted forest green cabinetry"
              width={1344}
              height={756}
              decoding="async"
              className="hero-zoom-settle h-full w-full object-cover object-[center_45%]"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(11, 26, 20, 0.88) 0%, rgba(13, 30, 23, 0.62) 48%, rgba(13, 30, 23, 0.25) 100%), linear-gradient(180deg, rgba(11, 26, 20, 0.48) 0%, transparent 28%, rgba(11, 26, 20, 0.74) 100%)'
            }}
          />
        </div>

        <div className="studio-container relative z-10 my-auto py-8 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[660px]"
          >
            <div className="mb-4 inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold-pale sm:mb-6 sm:gap-3.5 sm:text-[0.74rem] sm:tracking-[0.24em]">
              <span className="h-px w-6 shrink-0 bg-gold-bright sm:w-10" aria-hidden="true" />
              <span>Boutique Cosmetic &amp; Restorative Dentistry</span>
            </div>

            <h1 className="mb-4 font-serif text-[clamp(2.2rem,6vw,4.85rem)] font-medium leading-[1.07] tracking-[-0.02em] text-ivory sm:mb-6">
              The Art of a{' '}
              <em className="block font-normal italic text-gold-pale">Beautiful Smile.</em>
            </h1>

            <p className="mb-7 max-w-[520px] text-[0.98rem] leading-[1.7] text-ivory/90 sm:mb-9 sm:text-[1.18rem]">
              Exceptional dentistry. Thoughtful care. Confidence that lasts.
            </p>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => requestConsultation({})}
                className="btn-luxury btn-gold"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/treatments" className="btn-luxury btn-ghost-ivory">
                Explore Treatments
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Glassmorphic Studio Trust Bar */}
        <div className="relative z-10 border-t border-gold-bright/25 bg-forest-deep/65 backdrop-blur-md">
          <div className="studio-container grid grid-cols-1 lg:grid-cols-3">
            {HERO_TRUST_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`flex items-start gap-3.5 py-3.5 sm:py-5 lg:px-5 ${
                  idx === 0 ? 'lg:pl-0' : ''
                } ${
                  idx === HERO_TRUST_PILLARS.length - 1
                    ? 'lg:pr-0'
                    : 'border-b border-ivory/10 lg:border-r lg:border-b-0'
                }`}
              >
                <span className="pt-0.5 font-serif text-base italic text-gold-bright">
                  {pillar.index}
                </span>
                <div>
                  <strong className="block text-[0.9rem] font-semibold tracking-[0.02em] text-ivory">
                    {pillar.title}
                  </strong>
                  <span className="mt-0.5 block text-[0.8rem] text-ivory/75">
                    {pillar.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutPreviewSection />
      <ServicesShowcase sectionNumber="02" />
      <DoctorsShowcase sectionNumber="03" />
      <SmileMatcher />
      <ExperienceJourneySection sectionNumber="04" />
      <GallerySection sectionNumber="05" />
      <TestimonialsSection sectionNumber="06" />
      <BookingSection sectionNumber="07" />
    </>
  );
}
