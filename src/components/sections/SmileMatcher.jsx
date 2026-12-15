import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { DOCTORS, SERVICES, SMILE_FINDER_GOALS } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';
import { Reveal } from '../ui/Reveal';
import { ServiceIcon } from '../ui/ServiceIcon';

export function SmileMatcher() {
  const [selectedGoalId, setSelectedGoalId] = useState(SMILE_FINDER_GOALS[0].id);
  const { requestConsultation } = useStudio();

  const activeGoal =
    SMILE_FINDER_GOALS.find((g) => g.id === selectedGoalId) || SMILE_FINDER_GOALS[0];
  const recommendedService =
    SERVICES.find((s) => s.slug === activeGoal.recommendedSlug) || SERVICES[0];
  const recommendedDoctor =
    DOCTORS.find((d) => d.id === activeGoal.recommendedDoctorId) || DOCTORS[0];

  return (
    <section className="border-y border-forest/10 bg-beige py-16 sm:py-20">
      <div className="studio-container">
        <Reveal className="rounded-2xl border border-gold/40 bg-ivory-elevated p-6 shadow-editorial sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            {/* Goal Selector */}
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Interactive Smile Consultation Guide</span>
              </div>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-forest-rich">
                What Brings You to{' '}
                <em className="font-medium italic text-forest-soft">Ainchwar Dental Clinic?</em>
              </h2>
              <p className="mt-2.5 text-[0.95rem] text-ink-muted">
                Select your primary smile goal below to preview the recommended clinical pathway and
                lead specialist.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SMILE_FINDER_GOALS.map((goal) => {
                  const isActive = goal.id === activeGoal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoalId(goal.id)}
                      aria-pressed={isActive}
                      className={`flex flex-col items-start rounded-lg border p-4 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-gold bg-forest-rich text-ivory shadow-card'
                          : 'border-forest/15 bg-ivory text-forest-rich hover:border-gold/70 hover:bg-white'
                      }`}
                    >
                      <span className="font-serif text-[1.05rem] font-medium">{goal.label}</span>
                      <span
                        className={`mt-1 text-xs leading-snug ${
                          isActive ? 'text-ivory/75' : 'text-ink-muted'
                        }`}
                      >
                        {goal.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Recommendation Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGoal.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-gold/40 bg-forest-deep p-6 text-ivory sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-ivory/15 pb-4">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
                      Recommended Pathway
                    </span>
                    <div className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-forest-rich text-gold-pale">
                      <ServiceIcon name={recommendedService.iconName} className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-ivory sm:text-3xl">
                    {recommendedService.title}
                  </h3>
                  <p className="mt-3 text-[0.94rem] leading-relaxed text-ivory/80">
                    {activeGoal.rationale}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-lg border border-ivory/10 bg-forest-rich/70 p-4 text-xs">
                    <div>
                      <span className="block uppercase tracking-[0.14em] text-gold-bright">
                        Typical Duration
                      </span>
                      <span className="mt-1 block text-sm font-medium text-ivory">
                        {recommendedService.duration}
                      </span>
                    </div>
                    <div>
                      <span className="block uppercase tracking-[0.14em] text-gold-bright">
                        Visit Cadence
                      </span>
                      <span className="mt-1 block text-sm font-medium text-ivory">
                        {recommendedService.visits}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3.5 rounded-lg border border-ivory/10 bg-forest-rich/50 p-3.5">
                    <img
                      src={recommendedDoctor.image}
                      alt={recommendedDoctor.alt}
                      className="h-12 w-12 shrink-0 rounded-full border border-gold/50 object-cover object-top"
                      loading="lazy"
                    />
                    <div>
                      <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                        Lead Clinician
                      </span>
                      <strong className="block font-serif text-base font-medium text-ivory">
                        {recommendedDoctor.name}
                      </strong>
                      <span className="block text-xs text-ivory/70">{recommendedDoctor.role}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      requestConsultation({
                        service: recommendedService.title,
                        doctor: recommendedDoctor.name,
                        note: `Smile Guide Selection: ${activeGoal.label}`
                      })
                    }
                    className="btn-luxury btn-gold flex-1"
                  >
                    <span>Book This Pathway</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    to={`/treatments/${recommendedService.slug}`}
                    className="btn-luxury btn-ghost-ivory"
                  >
                    <span>Explore Details</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
