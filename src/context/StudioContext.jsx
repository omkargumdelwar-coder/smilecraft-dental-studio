import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [bookingPreset, setBookingPreset] = useState({
    service: '',
    doctor: '',
    note: '',
    triggerId: 0
  });

  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    index: 0
  });

  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  }, []);

  const openLightbox = useCallback((index = 0) => {
    setLightboxState({ isOpen: true, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const setLightboxIndex = useCallback((index) => {
    setLightboxState((prev) => ({ ...prev, index }));
  }, []);

  const scrollToAppointment = useCallback(() => {
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('booking-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
      return true;
    }
    return false;
  }, []);

  const requestConsultation = useCallback(
    ({ service = '', doctor = '', note = '' } = {}) => {
      setBookingPreset((prev) => ({
        service,
        doctor,
        note,
        triggerId: prev.triggerId + 1
      }));

      if (!scrollToAppointment()) {
        navigate('/contact#appointment');
      }
    },
    [navigate, scrollToAppointment]
  );

  // Scroll to hash or top on route change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (targetId === 'appointment') {
            window.setTimeout(() => {
              const nameInput = document.getElementById('booking-name');
              if (nameInput) nameInput.focus({ preventScroll: true });
            }, 400);
          }
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <StudioContext.Provider
      value={{
        bookingPreset,
        requestConsultation,
        scrollToAppointment,
        lightboxState,
        openLightbox,
        closeLightbox,
        setLightboxIndex,
        showToast
      }}
    >
      {children}

      {/* Accessible Global Notification Toast */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed top-20 left-1/2 z-[450] w-auto max-w-[92vw] -translate-x-1/2 px-2 sm:top-24"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-gold/50 bg-forest-deep/95 px-5 py-3 text-sm font-medium text-ivory shadow-float backdrop-blur-md"
            >
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-forest-deep">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
