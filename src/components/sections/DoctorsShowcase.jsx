import React, { useState } from 'react';
import { ArrowRight, UserRound } from 'lucide-react';
import { DOCTORS } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { DoctorModal } from '../modals/DoctorModal';

export function DoctorsShowcase({ sectionNumber = '03', showExtendedInfo = false }) {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const { requestConsultation } = useStudio();

  return (
    <section id="doctors" className="studio-section bg-ivory">
      <div className="studio-container">
        <SectionHeader
          number={sectionNumber}
          eyebrow="Clinical Team"
          title="Meet Our"
          emphasis="Specialists"
          lead="Dedicated clinicians committed to attentive diagnostics, gentle precision, and transparent smile care."
          split
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {DOCTORS.map((doc, idx) => (
            <Reveal key={doc.id} delay={idx * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-forest/15 bg-ivory-elevated transition-all duration-500 ease-luxury hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-card">
                <div className="overflow-hidden border-b border-forest/15 bg-beige">
                  <img
                    src={doc.image}
                    alt={doc.alt}
                    width={840}
                    height={1120}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-grow flex-col p-6 sm:p-7">
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                    {doc.role}
                  </span>
                  <h3 className="mt-1.5 mb-4 font-serif text-[1.45rem] font-medium text-forest-rich">
                    {doc.name}
                  </h3>

                  <dl className="mb-5 flex flex-grow flex-col gap-3 border-y border-forest/15 py-4">
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Specialty
                      </dt>
                      <dd className="mt-0.5 text-sm text-ink">{doc.specialty}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Credentials
                      </dt>
                      <dd className="mt-0.5 text-sm text-ink">{doc.credentials}</dd>
                    </div>
                    {showExtendedInfo && (
                      <div>
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          Studio Hours &amp; Languages
                        </dt>
                        <dd className="mt-0.5 text-sm text-ink">
                          {doc.availability} · {doc.languages}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        requestConsultation({
                          service: doc.defaultService,
                          doctor: doc.name,
                          note: `Consultation request with ${doc.name} (${doc.role})`
                        })
                      }
                      className="inline-flex min-h-[42px] items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-forest-rich transition-colors hover:text-gold-deep"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedDoctor(doc)}
                      aria-label={`View specialist dossier for ${doc.name}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-forest/15 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-muted transition-colors hover:border-gold-deep hover:text-forest-rich"
                    >
                      <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dossier</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <DoctorModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
    </section>
  );
}
