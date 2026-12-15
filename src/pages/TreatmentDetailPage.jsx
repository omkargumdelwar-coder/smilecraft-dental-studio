import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Shield, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/clinicData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { BookingSection } from '../components/sections/BookingSection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { useStudio } from '../context/StudioContext';

export function TreatmentDetailPage() {
  const { slug } = useParams();
  const { requestConsultation } = useStudio();

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <PageHero
        eyebrow="Treatment Not Found"
        title="This Clinical Guide"
        emphasis="Could Not Be Found."
        subtitle="Return to our full bespoke treatment portfolio to explore cosmetic, restorative, and orthodontic options."
        breadcrumbs={[{ label: 'Treatments', to: '/treatments' }, { label: 'Not Found' }]}
        actions={
          <Link to="/treatments" className="btn-luxury btn-gold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Treatments</span>
          </Link>
        }
      />
    );
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${service.category} · Clinical Discipline ${service.id}`}
        title={service.title}
        subtitle={service.heroTagline}
        breadcrumbs={[{ label: 'Treatments', to: '/treatments' }, { label: service.title }]}
        actions={
          <>
            <button
              type="button"
              onClick={() => requestConsultation({ service: service.title })}
              className="btn-luxury btn-gold"
            >
              <span>Book {service.title} Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link to="/treatments" className="btn-luxury btn-ghost-ivory">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Treatments</span>
            </Link>
          </>
        }
      />

      <section className="studio-section bg-ivory">
        <div className="studio-container">
          {/* Clinical Summary Metrics */}
          <div className="mb-14 grid grid-cols-1 gap-4 rounded-2xl border border-forest/15 bg-ivory-elevated p-6 shadow-card sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Session Duration
                </span>
                <strong className="mt-0.5 block font-serif text-lg font-medium text-forest-rich">
                  {service.duration}
                </strong>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Visit Cadence
                </span>
                <strong className="mt-0.5 block font-serif text-lg font-medium text-forest-rich">
                  {service.visits}
                </strong>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Comfort Standard
                </span>
                <strong className="mt-0.5 block font-serif text-lg font-medium text-forest-rich">
                  {service.comfortLevel}
                </strong>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ServiceIcon
                name={service.iconName}
                className="mt-1 h-5 w-5 shrink-0 text-gold-deep"
              />
              <div>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Expected Longevity
                </span>
                <strong className="mt-0.5 block font-serif text-lg font-medium text-forest-rich">
                  {service.longevity}
                </strong>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Clinical Protocol */}
            <Reveal>
              <h2 className="font-serif text-3xl font-medium text-forest-rich">
                Clinical Overview &amp; <em className="italic text-forest-soft">Protocol</em>
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.85] text-ink-muted">{service.overview}</p>

              <div className="mt-8 space-y-4">
                {service.protocol.map((step, i) => (
                  <div
                    key={step.step}
                    className="flex gap-4 rounded-xl border border-forest/15 bg-ivory-elevated p-5"
                  >
                    <span className="font-serif text-2xl italic text-gold-deep">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-forest-rich">
                        {step.step}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right Candidacy & Quick FAQs */}
            <Reveal delay={100} className="space-y-8">
              <div className="rounded-xl border border-gold/40 bg-forest-rich p-7 text-ivory">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                  Candidacy Checklist
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-ivory">
                  Who This Suits Best
                </h3>
                <ul className="mt-5 space-y-3">
                  {service.candidacy.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ivory/85">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => requestConsultation({ service: service.title })}
                  className="btn-luxury btn-gold mt-6 w-full"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div>
                <h3 className="mb-4 font-serif text-2xl font-medium text-forest-rich">
                  Common Questions
                </h3>
                <FaqAccordion items={service.faqs} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related Treatments */}
      <section className="studio-section border-t border-forest/15 bg-beige">
        <div className="studio-container">
          <h2 className="mb-8 font-serif text-2xl font-medium text-forest-rich sm:text-3xl">
            Complementary Disciplines
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/treatments/${item.slug}`}
                className="group rounded-xl border border-forest/15 bg-ivory-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card"
              >
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-medium text-forest-rich group-hover:text-gold-deep">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingSection sectionNumber="02" />
    </>
  );
}
