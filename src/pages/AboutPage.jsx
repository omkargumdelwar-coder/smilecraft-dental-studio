import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ABOUT_PILLARS,
  IMAGES,
  STUDIO_FAQS,
  STUDIO_STANDARDS
} from '../data/clinicData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { BookingSection } from '../components/sections/BookingSection';
import { useStudio } from '../context/StudioContext';

export function AboutPage() {
  const { requestConsultation } = useStudio();

  return (
    <>
      <PageHero
        eyebrow="About The Studio"
        title="Where Clinical Rigor Meets"
        emphasis="Quiet Sanctuary."
        subtitle="Designed like a bespoke private club in Civil Lines, Nagpur — uniting calm travertine architecture with internationally benchmarked cosmetic, orthodontic, and implant dentistry."
        breadcrumbs={[{ label: 'About Studio' }]}
        actions={
          <>
            <button
              type="button"
              onClick={() => requestConsultation({})}
              className="btn-luxury btn-gold"
            >
              <span>Schedule a Studio Visit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link to="/doctors" className="btn-luxury btn-ghost-ivory">
              Meet Our Specialists
            </Link>
          </>
        }
      />

      {/* Architectural Story & Philosophy */}
      <section className="studio-section bg-ivory">
        <div className="studio-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-tl-[110px] rounded-tr-xl rounded-br-xl rounded-bl-xl border border-gold/40 shadow-editorial">
                <img
                  src={IMAGES.aboutLounge}
                  alt="Ainchwar Dental Clinic reception lounge with marble desk and warm plaster finish"
                  width={864}
                  height={1152}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <SectionHeader
                number="01"
                eyebrow="Our Philosophy"
                title="Reimagining the Pace of"
                emphasis="Modern Dentistry"
                className="mb-6 sm:mb-6"
              />
              <p className="font-serif text-xl leading-relaxed text-forest-rich">
                Great dentistry should never feel rushed, opaque, or intimidating.
              </p>
              <p className="mt-4 text-[0.98rem] leading-[1.8] text-ink-muted">
                Every architectural detail inside Ainchwar Dental Clinic — from natural sunlit
                suites and olive velvet consultation seating to whisper-quiet electric handpieces —
                was chosen to calm the nervous system before your doctor even enters the room.
              </p>
              <p className="mt-4 text-[0.98rem] leading-[1.8] text-ink-muted">
                Clinically, we reject cookie-cutter veneers and aggressive tooth preparation.
                Instead, our specialists diagnose thoroughly using 3D optical imaging, explain every
                option with clear visual models, and preserve natural enamel wherever possible.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-forest/15 pt-7 sm:grid-cols-2">
                {ABOUT_PILLARS.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <strong className="block text-sm font-semibold text-forest-rich">
                        {item.title}
                      </strong>
                      <span className="text-xs leading-relaxed text-ink-muted">
                        {item.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clinical Standards Grid */}
      <section className="studio-section border-y border-forest/15 bg-beige">
        <div className="studio-container">
          <SectionHeader
            number="02"
            eyebrow="Studio Benchmarks"
            title="Standards Without"
            emphasis="Compromise"
            align="center"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_STANDARDS.map((std, idx) => (
              <Reveal key={std.label} delay={idx * 70}>
                <div className="h-full rounded-xl border border-forest/15 bg-ivory-elevated p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card">
                  <span className="font-serif text-3xl font-medium text-forest-rich sm:text-4xl">
                    {std.metric}
                  </span>
                  <h3 className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {std.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{std.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="studio-section bg-ivory">
        <div className="studio-container max-w-4xl">
          <SectionHeader
            number="03"
            eyebrow="Patient Clarity"
            title="Questions Before Your"
            emphasis="First Visit"
            align="center"
          />
          <FaqAccordion items={STUDIO_FAQS} />
        </div>
      </section>

      <BookingSection sectionNumber="04" />
    </>
  );
}
