import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/clinicData';

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateVisibility = () => {
      const pastHero = window.scrollY > 240;
      const footer = document.querySelector('footer');
      const footerInView = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 80
        : false;
      setVisible(pastHero && !footerInView);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [location.pathname]);

  const url = buildWhatsAppUrl(
    'Hello SmileCraft Dental Studio, I would like to enquire about a private dental consultation.'
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact SmileCraft Dental Studio on WhatsApp"
          title="WhatsApp Concierge"
          className="group fixed right-4 bottom-4 z-[150] inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-forest-deep text-ivory shadow-float transition-all duration-300 ease-luxury hover:-translate-y-1 hover:bg-gold hover:text-forest-deep sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[0.82rem] sm:font-semibold sm:tracking-[0.06em]"
        >
          <span className="relative hidden h-2 w-2 sm:flex" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-bright opacity-75 group-hover:bg-forest-deep" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-bright group-hover:bg-forest-deep" />
          </span>
          <MessageCircle
            className="h-5 w-5 text-gold-bright transition-colors group-hover:text-forest-deep sm:h-[18px] sm:w-[18px]"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">WhatsApp Concierge</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
