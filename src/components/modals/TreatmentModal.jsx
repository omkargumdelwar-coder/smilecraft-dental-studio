import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Shield, Sparkles, X } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';

export function TreatmentModal({ service, onClose }) {
  const closeBtnRef = useRef(null);
  const { requestConsultation } = useStudio();

  useEffect(() => {
    if (!service) return;
    document.body.classList.add('modal-open');
    window.setTimeout(() => closeBtnRef.current?.focus(), 50);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [service, onClose]);

  const handleBook = () => {
    const title = service.title;
    onClose();
    requestConsultation({ service: title });
  };

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[360] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${service.title} Clinical Guide`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-forest-deep/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-gold/40 bg-ivory-elevated shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-forest-rich px-6 py-5 text-ivory sm:px-8">
              <div>
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
                  {service.category} · Treatment {service.id}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-medium text-ivory sm:text-3xl">
                  {service.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close procedure details"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p className="font-serif text-lg leading-relaxed text-forest-rich">
                {service.heroTagline}
              </p>
              <p className="text-[0.95rem] leading-relaxed text-ink-muted">{service.overview}</p>

              <div className="grid grid-cols-1 gap-3 rounded-lg border border-forest/15 bg-ivory p-4 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Session Time
                    </span>
                    <span className="text-sm font-semibold text-forest-rich">{service.duration}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Schedule
                    </span>
                    <span className="text-sm font-semibold text-forest-rich">{service.visits}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Comfort
                    </span>
                    <span className="text-sm font-semibold text-forest-rich">{service.comfortLevel}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  Clinical Protocol
                </h4>
                <div className="space-y-3">
                  {service.protocol.map((step, i) => (
                    <div
                      key={step.step}
                      className="flex gap-3.5 rounded-md border border-forest/10 bg-ivory p-3.5"
                    >
                      <span className="font-serif text-base italic text-gold-deep">
                        0{i + 1}
                      </span>
                      <div>
                        <strong className="block text-sm font-semibold text-forest-rich">
                          {step.step}
                        </strong>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  Ideal For
                </h4>
                <ul className="space-y-2">
                  {service.candidacy.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-soft" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border-t border-forest/10 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleBook}
                  className="btn-luxury btn-forest flex-1"
                >
                  <span>Book {service.title} Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to={`/treatments/${service.slug}`}
                  onClick={onClose}
                  className="btn-luxury btn-outline-dark"
                >
                  <span>Full Treatment Guide</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
