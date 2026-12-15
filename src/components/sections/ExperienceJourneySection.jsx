import React from 'react';
import { EXPERIENCE_STEPS, IMAGES } from '../../data/clinicData';
import { Reveal } from '../ui/Reveal';

export function ExperienceJourneySection({ sectionNumber = '04' }) {
  return (
    <section id="experience" className="studio-section bg-forest-rich text-ink-dark">
      <div className="studio-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="relative overflow-hidden rounded-xl border border-gold/40 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)]">
            <img
              src={IMAGES.experienceConsultation}
              alt="Private sunlit consultation suite with travertine table and olive green velvet armchairs"
              width={1100}
              height={825}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="surface-glass-dark absolute bottom-4 left-4 rounded border border-gold/40 px-4 py-3 sm:bottom-6 sm:left-6">
              <span className="block font-serif text-base text-gold-pale">Private Sanctuary</span>
              <small className="block text-xs text-ivory/80">Composed, unhurried care</small>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mb-4 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-bright">
              <span className="font-serif text-[0.9rem] italic">{sectionNumber}</span>
              <span className="h-px w-8 bg-gold-bright opacity-70" aria-hidden="true" />
              <span>The Treatment Experience</span>
            </div>

            <h2 className="font-serif text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-ink-dark">
              Dentistry Designed Around{' '}
              <em className="font-medium italic text-gold-pale">Calm &amp; Clarity.</em>
            </h2>

            <p className="mt-5 mb-8 text-[1rem] leading-[1.75] text-ivory/80">
              Every appointment unfolds with quiet hospitality — removing the rush and clinical
              tension often associated with dental visits.
            </p>

            <ol className="grid gap-5">
              {EXPERIENCE_STEPS.map((step, idx) => (
                <li
                  key={step.roman}
                  className={`grid grid-cols-[34px_1fr] gap-4 sm:grid-cols-[42px_1fr] ${
                    idx < EXPERIENCE_STEPS.length - 1
                      ? 'border-b border-ivory/15 pb-5'
                      : ''
                  }`}
                >
                  <span className="font-serif text-[1.35rem] italic leading-tight text-gold-bright">
                    {step.roman}
                  </span>
                  <div>
                    <h3 className="mb-1 font-serif text-[1.2rem] font-medium text-ivory">
                      {step.title}
                    </h3>
                    <p className="text-[0.9rem] leading-[1.65] text-ivory/78">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
