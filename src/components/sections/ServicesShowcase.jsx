import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Eye, Search } from 'lucide-react';
import { SERVICES } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { ServiceIcon } from '../ui/ServiceIcon';
import { TreatmentModal } from '../modals/TreatmentModal';

const CATEGORIES = ['All', 'Aesthetic', 'Restorative', 'Alignment'];

export function ServicesShowcase({
  sectionNumber = '02',
  showSearch = false,
  limit = null,
  headerAlign = 'center'
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedService, setInspectedService] = useState(null);
  const { requestConsultation } = useStudio();

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = SERVICES.filter((svc) => {
      const matchesCat = activeCategory === 'All' || svc.category === activeCategory;
      const matchesQuery =
        !query ||
        svc.title.toLowerCase().includes(query) ||
        svc.shortDescription.toLowerCase().includes(query) ||
        svc.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
    return limit ? list.slice(0, limit) : list;
  }, [activeCategory, searchQuery, limit]);

  return (
    <section
      id="services"
      className="studio-section border-y border-forest/15 bg-beige"
    >
      <div className="studio-container">
        <SectionHeader
          number={sectionNumber}
          eyebrow="Bespoke Dental Services"
          title="Complete Care For Your"
          emphasis="Smile"
          lead="Tailored aesthetic and restorative consultations designed around natural harmony, clinical precision, and lasting comfort."
          align={headerAlign}
          className="mb-8 sm:mb-10"
        />

        {/* Category Filter Tabs & Optional Search */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-forest/15 bg-ivory-elevated p-1.5"
            role="tablist"
            aria-label="Filter dental treatments by discipline"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active ? 'text-ivory' : 'text-forest-rich hover:text-gold-deep'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-forest-rich"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {showSearch ? (
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments..."
                aria-label="Search treatments"
                className="min-h-[44px] w-full rounded-full border border-forest/15 bg-ivory-elevated py-2 pr-4 pl-10 text-sm text-ink transition-all focus:border-gold-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
            </div>
          ) : (
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 border-b border-gold/60 pb-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest-rich transition-colors hover:text-gold-deep"
            >
              <span>View Full Clinical Menu</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Treatment Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="rounded-xl border border-forest/15 bg-ivory-elevated p-10 text-center">
            <p className="font-serif text-xl text-forest-rich">
              No treatments matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="btn-luxury btn-outline-dark mt-5"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 3) * 70}>
                <article className="group relative flex h-full flex-col rounded-xl border border-forest/15 bg-ivory-elevated p-7 transition-all duration-500 ease-luxury hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-editorial sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-8 left-8 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-serif text-base italic text-gold-deep">
                        {service.id}
                      </span>
                      <span className="rounded-full border border-forest/10 bg-ivory px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        {service.category}
                      </span>
                    </div>
                    <div className="grid h-13 w-13 h-[52px] w-[52px] place-items-center rounded-full border border-forest/15 bg-forest/[0.04] text-forest-rich transition-all duration-300 group-hover:border-gold group-hover:bg-forest-rich group-hover:text-gold-pale">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                  </div>

                  <h3 className="font-serif text-[1.45rem] font-medium text-forest-rich">
                    <Link
                      to={`/treatments/${service.slug}`}
                      className="transition-colors hover:text-gold-deep"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-3 flex-grow text-[0.94rem] leading-[1.72] text-ink-muted">
                    {service.shortDescription}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
                    <Clock className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                    <span>{service.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.visits}</span>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-forest/15 pt-4">
                    <button
                      type="button"
                      onClick={() => requestConsultation({ service: service.title })}
                      className="inline-flex min-h-[40px] items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-forest-rich transition-colors hover:text-gold-deep"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedService(service)}
                      aria-label={`Inspect clinical guide for ${service.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-forest/15 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-muted transition-colors hover:border-gold-deep hover:text-forest-rich"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <TreatmentModal service={inspectedService} onClose={() => setInspectedService(null)} />
    </section>
  );
}
