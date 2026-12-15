import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';

export function GalleryLightbox() {
  const { lightboxState, closeLightbox, setLightboxIndex } = useStudio();
  const { isOpen, index } = lightboxState;
  const closeRef = useRef(null);

  const total = GALLERY_ITEMS.length;
  const safeIndex = ((index % total) + total) % total;
  const current = GALLERY_ITEMS[safeIndex];

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
      window.setTimeout(() => closeRef.current?.focus(), 50);
    } else {
      document.body.classList.remove('modal-open');
    }

    const onKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') setLightboxIndex((safeIndex - 1 + total) % total);
      if (e.key === 'ArrowRight') setLightboxIndex((safeIndex + 1) % total);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [isOpen, safeIndex, total, closeLightbox, setLightboxIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Clinic Gallery Viewer"
          className="fixed inset-0 z-[400] grid place-items-center p-4"
        >
          <div
            onClick={closeLightbox}
            className="absolute inset-0 bg-[#09140F]/92 backdrop-blur-md"
          />

          <div className="relative z-10 flex w-[min(1020px,94vw)] flex-wrap items-center justify-center gap-3 pt-12 sm:flex-nowrap sm:gap-4 sm:pt-0">
            <button
              ref={closeRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery preview"
              className="absolute top-0 right-0 grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-forest-deep/90 text-ivory transition-colors hover:bg-gold hover:text-forest-deep sm:-top-14"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex((safeIndex - 1 + total) % total)}
              aria-label="Previous gallery photograph"
              className="order-2 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/50 bg-forest-deep/90 text-ivory transition-colors hover:bg-gold hover:text-forest-deep sm:order-1"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.figure
              key={current.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 flex max-h-[78vh] w-full flex-col gap-3 rounded-lg border border-gold/40 bg-forest-deep p-3 sm:order-2 sm:max-h-[86vh] sm:w-auto sm:p-4"
            >
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[56vh] w-full rounded object-contain sm:max-h-[72vh] sm:w-auto"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 text-sm">
                <span className="font-serif text-base text-gold-pale">{current.caption}</span>
                <span className="text-xs uppercase tracking-[0.16em] text-ivory/65">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={() => setLightboxIndex((safeIndex + 1) % total)}
              aria-label="Next gallery photograph"
              className="order-3 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/50 bg-forest-deep/90 text-ivory transition-colors hover:bg-gold hover:text-forest-deep"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
