import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, Calendar, CheckCircle2, Globe, X } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';

export function DoctorModal({ doctor, onClose }) {
  const closeBtnRef = useRef(null);
  const { requestConsultation } = useStudio();

  useEffect(() => {
    if (!doctor) return;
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
  }, [doctor, onClose]);

  const handleRequest = () => {
    const selected = doctor;
    onClose();
    requestConsultation({
      service: selected.defaultService,
      doctor: selected.name,
      note: `Consultation request with ${selected.name} (${selected.role})`
    });
  };

  return (
    <AnimatePresence>
      {doctor && (
        <div
          className="fixed inset-0 z-[360] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${doctor.name} Specialist Dossier`}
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
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-gold/40 bg-ivory-elevated shadow-2xl"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close specialist profile"
              className="absolute top-4 right-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-forest/15 bg-ivory/95 text-forest-rich shadow-sm transition-colors hover:border-gold hover:bg-forest-rich hover:text-ivory"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
              <div className="bg-beige">
                <img
                  src={doctor.image}
                  alt={doctor.alt}
                  className="h-72 w-full object-cover object-top md:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div className="space-y-4">
                  <div>
                    <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      {doctor.role}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-forest-rich sm:text-3xl">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ink-muted">{doctor.credentials}</p>
                  </div>

                  <blockquote className="border-l-2 border-gold bg-ivory p-3.5 font-serif text-sm italic leading-relaxed text-forest-rich">
                    &ldquo;{doctor.philosophy}&rdquo;
                  </blockquote>

                  <div className="grid grid-cols-1 gap-2.5 text-sm">
                    <div className="flex items-center gap-2.5 text-ink-muted">
                      <Award className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <span>{doctor.experience}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-ink-muted">
                      <Globe className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <span>{doctor.languages}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-ink-muted">
                      <Calendar className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <span>{doctor.availability}</span>
                    </div>
                  </div>

                  <div className="border-t border-forest/10 pt-4">
                    <h4 className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                      Clinical Focus
                    </h4>
                    <ul className="space-y-1.5">
                      {doctor.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-soft" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-forest/10 pt-5">
                  <button
                    type="button"
                    onClick={handleRequest}
                    className="btn-luxury btn-forest w-full"
                  >
                    <span>Book with {doctor.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
